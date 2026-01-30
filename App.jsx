/**
 * CMU Tour - Main App Component
 * Manages application state and screen navigation
 */

import { useState, useEffect } from 'react';
import { translations, supportedLanguages } from './data/translations.js';
import { tourStops, stopBackgrounds } from './data/tourStops.js';
import LanguageScreen from './components/LanguageScreen.jsx';
import OnboardingScreen from './components/OnboardingScreen.jsx';
import TourScreen from './components/TourScreen.jsx';

// Screen types
const SCREENS = {
  LANGUAGE: 'language',
  ONBOARDING: 'onboarding',
  TOUR: 'tour'
};

function App() {
  // Navigation state
  const [currentScreen, setCurrentScreen] = useState(SCREENS.LANGUAGE);
  const [language, setLanguage] = useState('en');
  const [onboardingStep, setOnboardingStep] = useState(0);
  
  // Tour state
  const [currentStop, setCurrentStop] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  
  // Get current translations
  const t = translations[language];
  const stops = tourStops[language];

  // Simulate audio playback
  useEffect(() => {
    let interval;
    if (isPlaying && currentScreen === SCREENS.TOUR) {
      interval = setInterval(() => {
        setAudioProgress(prev => {
          if (prev >= 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.005;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentScreen]);

  // Reset audio when changing stops
  useEffect(() => {
    setAudioProgress(0);
    setIsPlaying(false);
  }, [currentStop]);

  // Handlers
  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
  };

  const handleStartTour = () => {
    setCurrentScreen(SCREENS.ONBOARDING);
  };

  const handleOnboardingNext = () => {
    if (onboardingStep < t.onboarding.length - 1) {
      setOnboardingStep(prev => prev + 1);
    } else {
      setCurrentScreen(SCREENS.TOUR);
    }
  };

  const handleStopSelect = (index) => {
    setCurrentStop(index);
  };

  const handlePlayPause = () => {
    setIsPlaying(prev => !prev);
  };

  const handleSeek = (progress) => {
    setAudioProgress(progress);
  };

  const handleRewind = () => {
    setAudioProgress(prev => Math.max(0, prev - 0.1));
  };

  const handleForward = () => {
    setAudioProgress(prev => Math.min(1, prev + 0.1));
  };

  const handleSkip = () => {
    if (currentStop < stops.length - 1) {
      setCurrentStop(prev => prev + 1);
    }
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case SCREENS.LANGUAGE:
        return (
          <LanguageScreen
            currentLanguage={language}
            onLanguageSelect={handleLanguageSelect}
            onStart={handleStartTour}
            languages={supportedLanguages}
            labels={t}
          />
        );
        
      case SCREENS.ONBOARDING:
        return (
          <OnboardingScreen
            currentStep={onboardingStep}
            totalSteps={t.onboarding.length}
            onNext={handleOnboardingNext}
            content={t.onboarding[onboardingStep]}
            labels={t}
          />
        );
        
      case SCREENS.TOUR:
        return (
          <TourScreen
            currentStop={currentStop}
            stops={stops}
            stopBackground={stopBackgrounds[currentStop]}
            isPlaying={isPlaying}
            audioProgress={audioProgress}
            menuOpen={menuOpen}
            onMenuOpen={() => setMenuOpen(true)}
            onMenuClose={() => setMenuOpen(false)}
            onPlayPause={handlePlayPause}
            onStopSelect={handleStopSelect}
            onSeek={handleSeek}
            onRewind={handleRewind}
            onForward={handleForward}
            onSkip={handleSkip}
            labels={t}
            studentStories={t.studentStories}
          />
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="app">
      {renderScreen()}
    </div>
  );
}

export default App;
