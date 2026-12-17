import { mergeMissingExtra } from './mergeMissingExtra';

describe('mergeMissingExtra', () => {
  it('adds missing fields', () => {
    expect(mergeMissingExtra(undefined, { synonyms: ['a', 'b'] })).toEqual({
      extra: { synonyms: ['a', 'b'] },
      changed: true,
    });
    expect(mergeMissingExtra({ sideA: 'front' }, { synonyms: ['a'] })).toEqual({
      extra: { sideA: 'front', synonyms: ['a'] },
      changed: true,
    });
  });

  it('never overrides existing fields', () => {
    const existing = { synonyms: ['mine'], sideA: 'A', sideB: 'B' };
    expect(
      mergeMissingExtra(existing, {
        synonyms: ['theirs'],
        sideA: 'x',
        sideB: 'y',
      })
    ).toEqual({ extra: existing, changed: false });
  });

  it('keeps existing empty values', () => {
    expect(mergeMissingExtra({ synonyms: [] }, { synonyms: ['a'] })).toEqual({
      extra: { synonyms: [] },
      changed: false,
    });
  });

  it('skips empty candidates', () => {
    expect(mergeMissingExtra(undefined, { synonyms: [] })).toEqual({
      extra: undefined,
      changed: false,
    });
    expect(mergeMissingExtra(undefined, undefined)).toEqual({
      extra: undefined,
      changed: false,
    });
  });

  it('is idempotent', () => {
    const first = mergeMissingExtra(undefined, { synonyms: ['a'] });
    expect(mergeMissingExtra(first.extra, { synonyms: ['a'] })).toEqual({
      extra: first.extra,
      changed: false,
    });
  });
});
