import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useTimer } from '../useTimer';

describe('useTimer', () => {
  const initialDurations = {
    work: 25,
    'short-break': 5,
    'long-break': 15,
  };

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('应该初始化正确的时长', () => {
    const { result } = renderHook(() => useTimer({ 
      initialDurations, 
      onTimerEnd: vi.fn() 
    }));
    
    expect(result.current.timeLeft).toBe(25 * 60);
    expect(result.current.mode).toBe('work');
  });

  it('点击 toggle 后应该开始倒计时', () => {
    const { result } = renderHook(() => useTimer({ 
      initialDurations, 
      onTimerEnd: vi.fn() 
    }));

    act(() => {
      result.current.toggleTimer();
    });

    expect(result.current.isActive).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.timeLeft).toBe(25 * 60 - 1);
  });

  it('切换模式后应该更新时间', () => {
    const { result } = renderHook(() => useTimer({ 
      initialDurations, 
      onTimerEnd: vi.fn() 
    }));

    act(() => {
      result.current.switchMode('short-break');
    });

    expect(result.current.mode).toBe('short-break');
    expect(result.current.timeLeft).toBe(5 * 60);
  });

  it('计时结束时应该调用 onTimerEnd', async () => {
    const onTimerEnd = vi.fn();
    const { result } = renderHook(() => useTimer({ 
      initialDurations: { ...initialDurations, work: 1 / 60 }, // 1秒
      onTimerEnd 
    }));

    act(() => {
      result.current.toggleTimer();
    });

    await act(async () => {
      vi.advanceTimersByTime(1000);
      // 给微任务队列一个机会
      await Promise.resolve();
    });

    expect(result.current.timeLeft).toBeLessThanOrEqual(0);
    expect(onTimerEnd).toHaveBeenCalledTimes(1);
  });
});
