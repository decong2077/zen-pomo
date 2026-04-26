import { useState, useEffect, useCallback, useRef } from 'react';

export type TimerMode = 'work' | 'short-break' | 'long-break';

interface UseTimerProps {
  initialDurations: Record<TimerMode, number>;
  onTimerEnd: (mode: TimerMode) => void;
}

export const useTimer = ({ initialDurations, onTimerEnd }: UseTimerProps) => {
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(initialDurations[mode] * 60);
  const [isActive, setIsActive] = useState(false);
  
  const expectedEndRef = useRef<number | null>(null);
  const onTimerEndRef = useRef(onTimerEnd);
  // 记录上一次的配置，用于对比
  const prevDurationsRef = useRef(initialDurations);

  useEffect(() => {
    onTimerEndRef.current = onTimerEnd;
  }, [onTimerEnd]);

  // 处理模式切换
  const switchMode = useCallback((newMode: TimerMode) => {
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(initialDurations[newMode] * 60);
    expectedEndRef.current = null;
  }, [initialDurations]);

  // 仅在配置真正变化且处于非运行状态时更新时间
  useEffect(() => {
    const isDurationChanged = 
      initialDurations.work !== prevDurationsRef.current.work ||
      initialDurations['short-break'] !== prevDurationsRef.current['short-break'] ||
      initialDurations['long-break'] !== prevDurationsRef.current['long-break'];

    if (isDurationChanged) {
      if (!isActive) {
        setTimeLeft(initialDurations[mode] * 60);
      }
      prevDurationsRef.current = initialDurations;
    }
  }, [initialDurations, mode, isActive]);

  const toggleTimer = useCallback(() => {
    if (!isActive) {
      expectedEndRef.current = Date.now() + timeLeft * 1000;
    } else {
      expectedEndRef.current = null;
    }
    setIsActive(!isActive);
  }, [isActive, timeLeft]);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTimeLeft(initialDurations[mode] * 60);
    expectedEndRef.current = null;
  }, [mode, initialDurations]);

  useEffect(() => {
    let intervalId: number;

    if (isActive && timeLeft > 0) {
      intervalId = window.setInterval(() => {
        if (expectedEndRef.current) {
          const remaining = Math.max(0, Math.round((expectedEndRef.current - Date.now()) / 1000));
          
          if (remaining <= 0) {
            setTimeLeft(0);
            setIsActive(false);
            expectedEndRef.current = null;
            onTimerEndRef.current(mode);
            clearInterval(intervalId);
          } else {
            setTimeLeft(remaining);
          }
        }
      }, 100);
    }

    return () => clearInterval(intervalId);
  }, [isActive, mode]);

  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return {
    timeLeft,
    formatTime,
    isActive,
    mode,
    toggleTimer,
    resetTimer,
    switchMode,
    setMode
  };
};
