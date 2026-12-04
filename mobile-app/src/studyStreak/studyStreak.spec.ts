import { configureApi } from '@vocably/api';
import { StudyStreak } from '@vocably/model';
import { createServer } from 'http';
import { AddressInfo } from 'net';
import * as asyncAppStorage from '../asyncAppStorage';
import { AuthStatus, saveAuthStatusToStorage } from '../auth/authStatusStorage';
import {
  addStudyStreakTransformation,
  applyStudyStreakTransformation,
  loadStudyStreakTransformations,
  StudyStreakTransformation,
  syncStudyStreak,
} from './studyStreak';

// An in-process stand-in for the study streak endpoint of the API.
type Backend = {
  url: string;
  streak: StudyStreak | null;
  requests: string[];
  failingMethods: string[];
  close: () => Promise<void>;
};

const startBackend = async (): Promise<Backend> => {
  const backend = {
    streak: null,
    requests: [],
    failingMethods: [],
  } as unknown as Backend;

  const server = createServer((req, res) => {
    let body = '';
    req.on('data', (chunk: Buffer) => (body += chunk.toString()));
    req.on('end', () => {
      const method = req.method ?? 'GET';
      backend.requests.push(`${method} ${req.url}`);

      if (backend.failingMethods.includes(method)) {
        res.statusCode = 500;
        res.end('Server is down');
        return;
      }

      if (req.url !== '/files/study-streak.json') {
        res.statusCode = 404;
        res.end();
        return;
      }

      if (method === 'GET') {
        res.setHeader('Content-Type', 'application/json');
        res.end(backend.streak ? JSON.stringify(backend.streak) : '');
        return;
      }

      if (method === 'PUT') {
        backend.streak = JSON.parse(body);
        res.end();
        return;
      }

      res.statusCode = 404;
      res.end();
    });
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  backend.url = `http://127.0.0.1:${port}`;
  backend.close = () =>
    new Promise<void>((resolve) => {
      server.closeAllConnections();
      server.close(() => resolve());
    });

  return backend;
};

const loggedIn: AuthStatus = {
  status: 'logged-in',
  sub: 'user-1',
  email: 'user@example.com',
  isPaidGroup: false,
};

const anonymous: AuthStatus = {
  status: 'anonymous-logged-in',
  id: 'anonymous-1',
};

const streak = (days: number, lastStudyDay: string): StudyStreak => ({
  days,
  longestStreak: days,
  lastStudyDay,
  lastStudyTimezone: 'Europe/Berlin',
});

const studied = (day: string): StudyStreakTransformation => ({
  type: 'studied',
  day,
  timezone: 'Europe/Berlin',
});

let backend: Backend;

beforeEach(async () => {
  backend = await startBackend();
  configureApi({
    publicBaseUrl: backend.url,
    baseUrl: backend.url,
    region: 'test',
    cardsBucket: 'test',
    getJwtToken: async () => 'token',
  });

  await asyncAppStorage.clearAll();
  await saveAuthStatusToStorage(loggedIn);
});

afterEach(async () => {
  await backend.close();
});

describe('applyStudyStreakTransformation', () => {
  it('extends the streak on the following day', () => {
    expect(
      applyStudyStreakTransformation(
        streak(10, '2026-12-03'),
        studied('2026-12-04')
      )
    ).toEqual({ ...streak(11, '2026-12-04') });
  });

  it('restarts the streak after a gap', () => {
    expect(
      applyStudyStreakTransformation(
        streak(10, '2026-12-01'),
        studied('2026-12-04')
      )
    ).toEqual({ ...streak(1, '2026-12-04'), longestStreak: 10 });
  });

  it('leaves the streak alone for the same or an earlier day', () => {
    const current = streak(10, '2026-12-04');

    expect(applyStudyStreakTransformation(current, studied('2026-12-04'))).toBe(
      current
    );
    expect(applyStudyStreakTransformation(current, studied('2026-12-01'))).toBe(
      current
    );
  });
});

describe('addStudyStreakTransformation', () => {
  it('stores one transformation per day', async () => {
    await addStudyStreakTransformation(studied('2026-12-04'));
    await addStudyStreakTransformation(studied('2026-12-04'));

    expect(await loadStudyStreakTransformations()).toEqual([
      studied('2026-12-04'),
    ]);
    expect(
      JSON.parse(
        (await asyncAppStorage.getItem('user-1.studyStreakTransformations'))!
      )
    ).toHaveLength(1);
  });
});

describe('syncStudyStreak', () => {
  it('applies pending transformations to the latest server streak', async () => {
    // The local copy might be days old; the server knows about yesterday.
    backend.streak = streak(10, '2026-12-03');
    await addStudyStreakTransformation(studied('2026-12-04'));

    const result = await syncStudyStreak();

    expect(result).toEqual({ success: true, value: streak(11, '2026-12-04') });
    expect(backend.streak).toEqual(streak(11, '2026-12-04'));
    expect(await loadStudyStreakTransformations()).toEqual([]);
  });

  it('does not overwrite a newer server streak with an older transformation', async () => {
    backend.streak = streak(5, '2026-12-04');
    await addStudyStreakTransformation(studied('2026-12-03'));

    const result = await syncStudyStreak();

    expect(result).toEqual({ success: true, value: streak(5, '2026-12-04') });
    expect(backend.streak).toEqual(streak(5, '2026-12-04'));
  });

  it('takes the server streak without saving when nothing is pending', async () => {
    backend.streak = streak(7, '2026-12-03');

    const result = await syncStudyStreak();

    expect(result).toEqual({ success: true, value: streak(7, '2026-12-03') });
    expect(backend.requests).toEqual(['GET /files/study-streak.json']);
  });

  it('keeps the transformations when the server streak cannot be saved', async () => {
    backend.streak = streak(10, '2026-12-03');
    backend.failingMethods = ['PUT'];
    await addStudyStreakTransformation(studied('2026-12-04'));

    const result = await syncStudyStreak();

    expect(result.success).toBe(false);
    expect(await loadStudyStreakTransformations()).toEqual([
      studied('2026-12-04'),
    ]);
  });

  it('makes no requests for an anonymous user', async () => {
    await saveAuthStatusToStorage(anonymous);

    const result = await syncStudyStreak();

    expect(result.success).toBe(false);
    expect(backend.requests).toEqual([]);
  });
});
