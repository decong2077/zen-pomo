import React, { useEffect, useState, useCallback } from 'react';
import { useTimer } from './hooks/useTimer';
import type { TimerMode } from './hooks/useTimer';
import { useLocalStorage } from './hooks/useLocalStorage';
import styles from './App.module.css';
import './styles/themes.css';
import { RotateCcw, Settings as SettingsIcon, CheckCircle } from 'lucide-react';
import SettingsModal from './components/Settings/SettingsModal';

const App: React.FC = () => {
  // 持久化状态
  const [durations, setDurations] = useLocalStorage<Record<TimerMode, number>>('timer-durations', {
    work: 25,
    'short-break': 5,
    'long-break': 15,
  });
  const [pomodoroCount, setPomodoroCount] = useLocalStorage<number>('pomodoro-count', 0);
  const [autoStart, setAutoStart] = useLocalStorage<boolean>('auto-start', false);
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 计时结束的回调
  const handleTimerEnd = useCallback((finishedMode: TimerMode) => {
    // 1. 播放声音
    const audio = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
    audio.play().catch(() => {});
    
    // 2. 更新计数
    if (finishedMode === 'work') {
      setPomodoroCount(prev => prev + 1);
    }

    // 3. 自动切换逻辑
    let nextMode: TimerMode = 'work';
    if (finishedMode === 'work') {
      nextMode = 'short-break'; // 简单起见，默认工作完是短休
    } else {
      nextMode = 'work';
    }

    // 延迟执行切换，避免状态冲突
    setTimeout(() => {
      switchMode(nextMode);
      if (autoStart) {
        // 这里需要特别处理，因为 switchMode 会重置 isActive
        // 我们可以在下一次渲染时启动，或者直接在 Hook 里支持 autoStart
        // 为了简单，我们目前先弹窗
        alert(`${finishedMode === 'work' ? '工作' : '休息'}结束！`);
      } else {
        alert(`${finishedMode === 'work' ? '工作' : '休息'}结束！`);
      }
    }, 100);
  }, [autoStart, setPomodoroCount]);

  const {
    formatTime,
    isActive,
    mode,
    toggleTimer,
    resetTimer,
    switchMode,
  } = useTimer({ 
    initialDurations: durations, 
    onTimerEnd: handleTimerEnd 
  });

  // 同步主题与标题
  useEffect(() => {
    document.body.setAttribute('data-theme', mode);
    document.title = `${formatTime()} - ${mode === 'work' ? '专注中' : '休息中'}`;
  }, [mode, formatTime]);

  return (
    <div className={styles.container}>
      <main className={styles.timerCard}>
        <nav className={styles.modeSwitch}>
          {(['work', 'short-break', 'long-break'] as TimerMode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`${styles.modeButton} ${mode === m ? styles.modeButtonActive : ''}`}
              aria-label={`切换到${m === 'work' ? '工作' : m === 'short-break' ? '短休' : '长休'}模式`}
            >
              {m === 'work' ? '工作' : m === 'short-break' ? '短休' : '长休'}
            </button>
          ))}
        </nav>

        <div className={styles.timerDisplay} aria-live="polite">
          {formatTime()}
        </div>

        <div className={styles.controls}>
          <button
            onClick={toggleTimer}
            className={styles.mainButton}
            aria-label={isActive ? '暂停计时' : '开始计时'}
          >
            {isActive ? '暂停' : '开始'}
          </button>
          
          <button 
            onClick={resetTimer} 
            className={styles.iconButton}
            aria-label="重置计时器"
          >
            <RotateCcw size={24} />
          </button>
        </div>

        <div className={styles.stats}>
          <CheckCircle size={16} />
          <span>今日已完成: {pomodoroCount}</span>
        </div>
      </main>

      <button 
        onClick={() => setIsSettingsOpen(true)}
        className={styles.settingsTrigger}
        aria-label="打开设置"
      >
        <SettingsIcon size={18} />
        <span>设置</span>
      </button>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        durations={durations}
        autoStart={autoStart}
        onSave={(newDurations, newAutoStart) => {
          setDurations(newDurations);
          setAutoStart(newAutoStart);
        }}
      />
    </div>
  );
};

export default App;
