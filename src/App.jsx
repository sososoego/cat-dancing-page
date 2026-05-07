import './styles/global.css';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, toggle, danceStyle, changeDanceStyle } = useAnimation();

  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '24px',
      }}
    >
      <h1
        style={{
          color: 'white',
          fontSize: 'clamp(1.4rem, 5vw, 2.2rem)',
          marginBottom: '12px',
          textAlign: 'center',
          textShadow: '0 2px 12px rgba(0,0,0,0.5)',
          letterSpacing: '0.05em',
        }}
      >
        🐱 춤추는 고양이
      </h1>
      <p
        style={{
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.95rem',
          marginBottom: '8px',
          textAlign: 'center',
        }}
      >
        {isPlaying ? '고양이가 신나게 춤을 추고 있어요!' : '고양이가 쉬고 있어요...'}
      </p>

      <DancingCat isPlaying={isPlaying} danceStyle={danceStyle} />

      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        danceStyle={danceStyle}
        onChangeDance={changeDanceStyle}
      />
    </main>
  );
}
