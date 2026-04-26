import React from 'react';
import { X } from 'lucide-react';
import type { TimerMode } from '../../hooks/useTimer';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  durations: Record<TimerMode, number>;
  onSave: (newDurations: Record<TimerMode, number>, autoStart: boolean) => void;
  autoStart: boolean;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, durations, onSave, autoStart }) => {
  const [localDurations, setLocalDurations] = React.useState(durations);
  const [localAutoStart, setLocalAutoStart] = React.useState(autoStart);

  if (!isOpen) return null;

  const handleChange = (mode: TimerMode, value: string) => {
    const numValue = parseInt(value, 10) || 0;
    setLocalDurations(prev => ({ ...prev, [mode]: numValue }));
  };

  const handleSave = () => {
    onSave(localDurations, localAutoStart);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      color: '#333'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        width: '90%',
        maxWidth: '400px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '18px', color: '#666' }}>计时器设置</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999' }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <p style={{ fontWeight: 'bold', borderBottom: '1px solid #eee', paddingBottom: '8px', color: '#555' }}>时间 (分钟)</p>
          <div style={{ display: 'flex', gap: '15px' }}>
            {(['work', 'short-break', 'long-break'] as TimerMode[]).map((mode) => (
              <div key={mode} style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '12px', color: '#999', marginBottom: '4px' }}>
                  {mode === 'work' ? '工作' : mode === 'short-break' ? '短休' : '长休'}
                </label>
                <input
                  type="number"
                  value={localDurations[mode]}
                  onChange={(e) => handleChange(mode, e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '4px',
                    border: '1px solid #ddd',
                    backgroundColor: '#efefef',
                    fontSize: '16px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', color: '#555' }}>自动开始下一轮</span>
          <input 
            type="checkbox" 
            checked={localAutoStart} 
            onChange={(e) => setLocalAutoStart(e.target.checked)}
            style={{ width: '20px', height: '20px', cursor: 'pointer' }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button
            onClick={handleSave}
            style={{
              padding: '10px 24px',
              backgroundColor: '#222',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
