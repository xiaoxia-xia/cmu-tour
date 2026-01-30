/**
 * CMU Tour - Language Selection Screen
 * First screen where users choose their language
 */

import { CMUTower, DropdownArrowIcon } from './Icons.jsx';

const LanguageScreen = ({ 
  currentLanguage, 
  onLanguageSelect, 
  onStart,
  languages,
  labels 
}) => {
  
  return (
    <div className="screen language-screen">
      <div className="screen-content">
        {/* CMU Illustration */}
        <CMUTower className="cmu-tower-icon" />
        
        {/* Title */}
        <h1 className="app-title">{labels.title}</h1>
        <p className="app-subtitle">{labels.subtitle}</p>
        
        {/* Language Selector */}
        <div className="language-selector">
          <div className="selector-header">
            <span>{labels.chooseLanguage}</span>
            <DropdownArrowIcon className="dropdown-icon" />
          </div>
          
          <div className="language-options">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => onLanguageSelect(lang.code)}
                className={`language-option ${currentLanguage === lang.code ? 'selected' : ''}`}
              >
                {lang.nativeName}
              </button>
            ))}
          </div>
        </div>
        
        {/* Start Button */}
        <button 
          className="primary-btn"
          onClick={onStart}
        >
          {labels.startTour}
        </button>
      </div>
    </div>
  );
};

export default LanguageScreen;
