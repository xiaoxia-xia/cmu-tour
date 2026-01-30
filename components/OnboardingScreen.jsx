/**
 * CMU Tour - Onboarding Screen
 * Instructions for how to use the tour
 */

import { CMUTower, MegaphoneIcon, PhoneTouchIcon } from './Icons.jsx';

const OnboardingScreen = ({ 
  currentStep, 
  totalSteps,
  onNext,
  content,
  labels
}) => {
  
  const isLastStep = currentStep >= totalSteps - 1;
  
  // Select icon based on step
  const StepIcon = currentStep === 0 ? MegaphoneIcon : PhoneTouchIcon;
  
  return (
    <div className="screen onboarding-screen">
      <div className="screen-content">
        {/* CMU Illustration (muted) */}
        <CMUTower className="cmu-tower-icon muted" />
        
        {/* Step Description */}
        <p className="onboarding-text">
          {content.description}
        </p>
        
        {/* Step Icon */}
        <div className="onboarding-icon">
          <StepIcon />
        </div>
        
        {/* Progress Dots */}
        <div className="progress-dots">
          {Array.from({ length: totalSteps }).map((_, index) => (
            <div
              key={index}
              className={`dot ${index === currentStep ? 'active' : ''}`}
            />
          ))}
        </div>
        
        {/* Next Button */}
        <button 
          className="primary-btn"
          onClick={onNext}
        >
          {isLastStep ? labels.begin : labels.next}
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;
