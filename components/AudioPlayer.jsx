/**
 * CMU Tour - Audio Player Component
 * Controls for playing tour audio narration
 */

import { PlayIcon, PauseIcon, SkipForwardIcon, Rewind10Icon, Forward10Icon } from './Icons.jsx';

const AudioPlayer = ({ 
  isPlaying, 
  onPlayPause, 
  progress = 0,
  onSeek,
  onRewind,
  onForward,
  onSkip
}) => {
  
  const handleProgressClick = (e) => {
    if (onSeek) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      onSeek(Math.max(0, Math.min(1, percentage)));
    }
  };

  return (
    <div className="audio-player">
      {/* Progress Bar */}
      <div 
        className="progress-container"
        onClick={handleProgressClick}
      >
        <div className="progress-track">
          <div 
            className="progress-fill"
            style={{ width: `${progress * 100}%` }}
          />
          <div 
            className="progress-thumb"
            style={{ left: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        <button 
          className="control-btn"
          onClick={onRewind}
          aria-label="Rewind 10 seconds"
        >
          <Rewind10Icon />
        </button>

        <button 
          className="control-btn play-btn"
          onClick={onPlayPause}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        <button 
          className="control-btn"
          onClick={onSkip}
          aria-label="Skip to next"
        >
          <SkipForwardIcon />
        </button>

        <button 
          className="control-btn"
          onClick={onForward}
          aria-label="Forward 10 seconds"
        >
          <Forward10Icon />
        </button>
      </div>
    </div>
  );
};

export default AudioPlayer;
