/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useThrottle } from "../../../../presentation/composables/useThrottle";

describe("useThrottle Composable", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should execute the callback immediately on the first call", () => {
    const callback = vi.fn();
    const throttledFn = useThrottle(callback, 1000);

    throttledFn();

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("should ignore subsequent calls within the delay period", () => {
    const callback = vi.fn();
    const throttledFn = useThrottle(callback, 1000);

    throttledFn();
    throttledFn();
    throttledFn();
    throttledFn();
    throttledFn();

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it("should allow another call after the delay period has passed", () => {
    const callback = vi.fn();
    const throttledFn = useThrottle(callback, 1000);

    throttledFn();
    
    vi.advanceTimersByTime(1001);
    
    throttledFn();

    expect(callback).toHaveBeenCalledTimes(2);
  });

  it("should pass correct arguments to the callback", () => {
    const callback = vi.fn();
    const throttledFn = useThrottle(callback, 1000);

    throttledFn("test-index", 5);
    
    expect(callback).toHaveBeenCalledWith("test-index", 5);
  });
});