const listeners = new Set<() => void>();

export const subscribeAuthChange = (listener: () => void): (() => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

export const emitAuthChange = (): void => {
  listeners.forEach((listener) => listener());
};
