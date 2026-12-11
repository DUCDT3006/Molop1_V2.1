export function createLifecycle(extraCleanup) {
  let disposed = false;
  const activeTimers = new Set();

  function safeTimeout(fn, ms) {
    const id = setTimeout(() => {
      activeTimers.delete(id);
      if (!disposed) fn();
    }, ms);
    activeTimers.add(id);
    return id;
  }

  function isDisposed() {
    return disposed;
  }

  if (typeof window !== 'undefined' && window.registerCleanup) {
    window.registerCleanup(() => {
      disposed = true;
      activeTimers.forEach(clearTimeout);
      activeTimers.clear();
      if (extraCleanup) extraCleanup();
    });
  }

  return { safeTimeout, isDisposed };
}
