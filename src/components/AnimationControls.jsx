import '../styles/controls.css';

const DANCE_STYLES = [
  { id: 'bounce', label: '바운스', emoji: '🎵' },
  { id: 'spin',   label: '스핀',   emoji: '🌀' },
  { id: 'wave',   label: '웨이브', emoji: '🌊' },
  { id: 'crazy',  label: '크레이지', emoji: '🔥' },
];

export default function AnimationControls({ isPlaying, onToggle, danceStyle, onChangeDance }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 제어">
      <button
        className={`btn-toggle ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className="dance-styles" role="group" aria-label="댄스 스타일 선택">
        {DANCE_STYLES.map(({ id, label, emoji }) => (
          <button
            key={id}
            className={`btn-style ${danceStyle === id ? 'active' : ''}`}
            onClick={() => onChangeDance(id)}
            aria-pressed={danceStyle === id}
            disabled={!isPlaying}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  );
}
