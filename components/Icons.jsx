/**
 * CMU Tour - Icon Components
 * SVG icons used throughout the application
 */

// CMU Tower/Arch illustration
const CMUTower = ({ className = "" }) => (
  <svg viewBox="0 0 200 280" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    {/* Tower base platform */}
    <rect x="20" y="250" width="160" height="8" />
    <rect x="10" y="258" width="180" height="8" />
    
    {/* Main colonnade - left wing */}
    <rect x="15" y="180" width="50" height="70" />
    <line x1="25" y1="180" x2="25" y2="250" />
    <line x1="35" y1="180" x2="35" y2="250" />
    <line x1="45" y1="180" x2="45" y2="250" />
    <line x1="55" y1="180" x2="55" y2="250" />
    <path d="M 20 250 Q 20 220, 30 220 Q 40 220, 40 250" />
    <path d="M 45 250 Q 45 220, 55 220 Q 65 220, 65 250" />
    
    {/* Main colonnade - right wing */}
    <rect x="135" y="180" width="50" height="70" />
    <line x1="145" y1="180" x2="145" y2="250" />
    <line x1="155" y1="180" x2="155" y2="250" />
    <line x1="165" y1="180" x2="165" y2="250" />
    <line x1="175" y1="180" x2="175" y2="250" />
    <path d="M 135 250 Q 135 220, 145 220 Q 155 220, 155 250" />
    <path d="M 160 250 Q 160 220, 170 220 Q 180 220, 180 250" />
    
    {/* Center arch structure */}
    <rect x="65" y="140" width="70" height="110" />
    <path d="M 70 250 Q 100 180, 130 250" strokeWidth="2" />
    <line x1="75" y1="140" x2="75" y2="250" />
    <line x1="125" y1="140" x2="125" y2="250" />
    
    {/* Tower structure */}
    <rect x="75" y="60" width="50" height="80" />
    <line x1="85" y1="60" x2="85" y2="140" />
    <line x1="95" y1="60" x2="95" y2="140" />
    <line x1="105" y1="60" x2="105" y2="140" />
    <line x1="115" y1="60" x2="115" y2="140" />
    
    {/* Tower top sections */}
    <rect x="80" y="35" width="40" height="25" />
    <rect x="85" y="15" width="30" height="20" />
    <rect x="90" y="5" width="20" height="10" />
    <line x1="100" y1="0" x2="100" y2="5" />
  </svg>
);

// Megaphone icon for onboarding
const MegaphoneIcon = ({ className = "w-32 h-24" }) => (
  <svg viewBox="0 0 100 80" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M 20 50 L 20 30 Q 20 25, 25 25 L 35 25 L 35 55 L 25 55 Q 20 55, 20 50" />
    <path d="M 35 25 L 70 15 Q 75 13, 75 20 L 75 60 Q 75 67, 70 65 L 35 55" />
    <circle cx="80" cy="20" r="3" />
    <circle cx="85" cy="30" r="2" />
    <circle cx="88" cy="40" r="3" />
    <path d="M 25 55 L 20 70 Q 18 75, 23 75 L 32 75 Q 37 75, 35 70 L 30 55" />
  </svg>
);

// Phone touch icon for onboarding
const PhoneTouchIcon = ({ className = "w-32 h-32" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="20" y="15" width="35" height="60" rx="4" />
    <circle cx="37" cy="65" r="3" />
    <rect x="25" y="22" width="25" height="35" strokeWidth="1" />
    <path d="M 60 50 Q 65 45, 70 50 L 80 60 Q 85 65, 80 70 L 65 80 Q 55 85, 50 75 L 45 60 Q 42 50, 50 50 Z" strokeWidth="2" />
    <path d="M 55 55 L 45 45" />
  </svg>
);

// Menu (hamburger) icon
const MenuIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

// Play icon
const PlayIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

// Pause icon
const PauseIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);

// Skip forward icon
const SkipForwardIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M5 4l10 8-10 8V4z" />
    <rect x="17" y="4" width="2" height="16" rx="1" />
  </svg>
);

// Rewind 10 seconds icon
const Rewind10Icon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 17l-5-5 5-5" />
    <text x="13" y="15" fontSize="8" fill="currentColor" stroke="none" fontWeight="600">10</text>
  </svg>
);

// Forward 10 seconds icon
const Forward10Icon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M13 17l5-5-5-5" />
    <text x="1" y="15" fontSize="8" fill="currentColor" stroke="none" fontWeight="600">10</text>
  </svg>
);

// Settings/Gear icon
const SettingsIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

// Chevron down icon
const ChevronDownIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

// Dropdown arrow icon
const DropdownArrowIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M7 10l5 5 5-5z" />
  </svg>
);

// User/Person icon
const UserIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <circle cx="12" cy="8" r="4" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </svg>
);

export {
  CMUTower,
  MegaphoneIcon,
  PhoneTouchIcon,
  MenuIcon,
  PlayIcon,
  PauseIcon,
  SkipForwardIcon,
  Rewind10Icon,
  Forward10Icon,
  SettingsIcon,
  ChevronDownIcon,
  DropdownArrowIcon,
  UserIcon
};
