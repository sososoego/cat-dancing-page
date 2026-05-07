import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

export default function DancingCat({ isPlaying, danceStyle }) {
  const animationClass = isPlaying ? `dance-${danceStyle}` : 'dance-idle';

  return (
    <div className="dancing-cat-wrapper">
      <div className="stage">
        <div className="spotlight" />
        <div className={`cat-container ${animationClass}`}>
          <img src={catSvg} alt="춤추는 고양이" className="cat-image" />
        </div>
        <div className="shadow" />
        <div className="music-notes" aria-hidden="true">
          {isPlaying && (
            <>
              <span className="note note-1">♪</span>
              <span className="note note-2">♫</span>
              <span className="note note-3">♬</span>
              <span className="note note-4">♩</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
