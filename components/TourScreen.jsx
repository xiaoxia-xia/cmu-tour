/**
 * CMU Tour - Tour Screen
 * Main tour view with audio player and content
 */

import { MenuIcon, UserIcon } from './Icons.jsx';
import AudioPlayer from './AudioPlayer.jsx';
import SideMenu from './SideMenu.jsx';

const TourScreen = ({ 
  currentStop,
  stops,
  stopBackground,
  isPlaying,
  audioProgress,
  menuOpen,
  onMenuOpen,
  onMenuClose,
  onPlayPause,
  onStopSelect,
  onSeek,
  onRewind,
  onForward,
  onSkip,
  labels,
  studentStories
}) => {
  
  const stop = stops[currentStop];
  
  return (
    <div className="screen tour-screen">
      {/* Side Menu */}
      <SideMenu
        isOpen={menuOpen}
        onClose={onMenuClose}
        stops={stops}
        currentStop={currentStop}
        onSelectStop={onStopSelect}
        labels={labels}
      />

      {/* Header Image */}
      <div 
        className="tour-header"
        style={{ background: stopBackground }}
      >
        <div className="header-overlay" />
        
        {/* Menu Button */}
        <button 
          className="menu-btn"
          onClick={onMenuOpen}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </button>
      </div>

      {/* Content */}
      <div className="tour-content">
        {/* Stop Title */}
        <div className="stop-header">
          <span className="stop-badge">{stop.id}</span>
          <h2 className="stop-title">{stop.name}</h2>
        </div>

        {/* Audio Player */}
        <div className="player-section">
          <AudioPlayer 
            isPlaying={isPlaying}
            progress={audioProgress}
            onPlayPause={onPlayPause}
            onSeek={onSeek}
            onRewind={onRewind}
            onForward={onForward}
            onSkip={onSkip}
          />
        </div>

        {/* Transcript */}
        <div className="transcript-card">
          <p className="transcript-text">
            {stop.description}
          </p>
          <button className="expand-btn" aria-label="Expand transcript">
            <svg viewBox="0 0 24 24" className="expand-icon" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Student Stories */}
        <div className="stories-section">
          <h3 className="stories-title">{labels.listenToStudents}</h3>
          <div className="stories-scroll">
            {studentStories.map((story, index) => (
              <div key={index} className="story-card">
                <div className="story-image">
                  <div className="story-avatar">
                    <UserIcon className="avatar-icon" />
                  </div>
                </div>
                <div className="story-info">
                  <p className="story-name">{story.name}</p>
                  <p className="story-topic">{story.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation Dots */}
      <div className="nav-dots">
        {stops.map((_, index) => (
          <button
            key={index}
            onClick={() => onStopSelect(index)}
            className={`nav-dot ${currentStop === index ? 'active' : ''}`}
            aria-label={`Go to stop ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TourScreen;
