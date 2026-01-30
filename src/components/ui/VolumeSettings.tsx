import { useState } from 'react';
import { useUIStore } from '@/store/uiStore';
import { playClick } from '@/audio/sounds';

const containerStyle: React.CSSProperties = {
  position: 'relative',
};

const buttonStyle: React.CSSProperties = {
  padding: '8px 12px',
  fontSize: '18px',
  background: 'rgba(30, 38, 56, 0.9)',
  border: '2px solid rgba(77, 102, 128, 0.5)',
  borderRadius: '8px',
  color: '#e0e8f0',
  cursor: 'pointer',
  transition: 'all 0.2s',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '44px',
  height: '44px',
};

const panelStyle: React.CSSProperties = {
  position: 'absolute',
  top: '100%',
  right: 0,
  marginTop: '8px',
  background: 'rgba(15, 20, 30, 0.95)',
  border: '2px solid rgba(77, 102, 128, 0.5)',
  borderRadius: '12px',
  padding: '16px',
  minWidth: '200px',
  zIndex: 100,
};

const titleStyle: React.CSSProperties = {
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#88bbee',
  marginBottom: '12px',
  letterSpacing: '1px',
};

const sliderContainerStyle: React.CSSProperties = {
  marginBottom: '12px',
};

const labelStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '13px',
  color: '#aabbcc',
  marginBottom: '6px',
};

const sliderStyle: React.CSSProperties = {
  width: '100%',
  height: '6px',
  WebkitAppearance: 'none',
  appearance: 'none',
  background: 'rgba(60, 80, 100, 0.6)',
  borderRadius: '3px',
  outline: 'none',
  cursor: 'pointer',
};

interface VolumeSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  icon: string;
}

function VolumeSlider({ label, value, onChange, icon }: VolumeSliderProps) {
  const percentage = Math.round(value * 100);

  return (
    <div style={sliderContainerStyle}>
      <div style={labelStyle}>
        <span>
          {icon} {label}
        </span>
        <span>{percentage}%</span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={percentage}
        onChange={(e) => onChange(parseInt(e.target.value) / 100)}
        style={sliderStyle}
      />
    </div>
  );
}

interface VolumeSettingsProps {
  position?: 'bottom-right' | 'bottom-left';
}

export function VolumeSettings({ position = 'bottom-right' }: VolumeSettingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const musicVolume = useUIStore((s) => s.musicVolume);
  const setMusicVolume = useUIStore((s) => s.setMusicVolume);
  const sfxVolume = useUIStore((s) => s.sfxVolume);
  const setSfxVolume = useUIStore((s) => s.setSfxVolume);

  const toggleOpen = () => {
    playClick();
    setIsOpen(!isOpen);
  };

  // Determine icon based on volumes
  const isMuted = musicVolume === 0 && sfxVolume === 0;
  const isLow = (musicVolume + sfxVolume) / 2 < 0.3;
  const icon = isMuted ? '🔇' : isLow ? '🔉' : '🔊';

  const panelPositionStyle: React.CSSProperties =
    position === 'bottom-left' ? { left: 0, right: 'auto' } : { right: 0, left: 'auto' };

  return (
    <div style={containerStyle}>
      <button
        style={buttonStyle}
        onClick={toggleOpen}
        title="Volume Settings"
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'rgba(136, 187, 238, 0.8)';
          e.currentTarget.style.background = 'rgba(40, 50, 70, 0.9)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(77, 102, 128, 0.5)';
          e.currentTarget.style.background = 'rgba(30, 38, 56, 0.9)';
        }}
      >
        {icon}
      </button>

      {isOpen && (
        <div style={{ ...panelStyle, ...panelPositionStyle }}>
          <div style={titleStyle}>VOLUME</div>

          <VolumeSlider label="Music" value={musicVolume} onChange={setMusicVolume} icon="🎵" />

          <VolumeSlider label="Effects" value={sfxVolume} onChange={setSfxVolume} icon="🔔" />

          <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
            <button
              style={{
                flex: 1,
                padding: '6px 12px',
                fontSize: '11px',
                background: 'rgba(51, 64, 89, 0.8)',
                border: '1px solid rgba(77, 102, 128, 0.5)',
                borderRadius: '4px',
                color: '#aaa',
                cursor: 'pointer',
              }}
              onClick={() => {
                setMusicVolume(0);
                setSfxVolume(0);
              }}
            >
              Mute All
            </button>
            <button
              style={{
                flex: 1,
                padding: '6px 12px',
                fontSize: '11px',
                background: 'rgba(51, 64, 89, 0.8)',
                border: '1px solid rgba(77, 102, 128, 0.5)',
                borderRadius: '4px',
                color: '#aaa',
                cursor: 'pointer',
              }}
              onClick={() => {
                setMusicVolume(0.7);
                setSfxVolume(0.7);
              }}
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
