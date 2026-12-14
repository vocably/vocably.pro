// Runs the given functions one at a time, in the order they were passed.
// Never call the lock from inside a function it runs: it would wait forever.
export const createLock = () => {
  let last: Promise<unknown> = Promise.resolve();

  return <T>(fn: () => Promise<T>): Promise<T> => {
    const run = last.then(fn, fn);
    last = run.catch(() => undefined);
    return run;
  };
};
