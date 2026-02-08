export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
) {
  let wait = false;

  return (...args: Parameters<T>): void => {
    if (wait) return;

    callback(...args);
    wait = true;

    setTimeout(() => {
      wait = false;
    }, delay);
  };
}
