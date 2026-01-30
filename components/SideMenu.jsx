/**
 * CMU Tour - Side Menu Component
 * Navigation drawer for tour stops
 */

import { MenuIcon, SettingsIcon } from './Icons.jsx';

const SideMenu = ({ 
  isOpen, 
  onClose, 
  stops, 
  currentStop, 
  onSelectStop,
  labels 
}) => {
  
  const handleStopClick = (index) => {
    onSelectStop(index);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`menu-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className={`side-menu ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="menu-header">
          <button onClick={onClose} className="menu-close-btn">
            <MenuIcon />
          </button>
          <span className="menu-title">{labels.navigation}</span>
        </div>
        
        {/* Stop List */}
        <div className="menu-content">
          {stops.map((stop, index) => (
            <button
              key={stop.id}
              onClick={() => handleStopClick(index)}
              className={`menu-item ${currentStop === index ? 'active' : ''}`}
            >
              <span className={`stop-number ${currentStop === index ? 'active' : ''}`}>
                {stop.id}
              </span>
              <span className="stop-name">{stop.name}</span>
            </button>
          ))}
        </div>
        
        {/* Footer */}
        <div className="menu-footer">
          <button className="settings-btn">
            <SettingsIcon />
            <span>{labels.settings}</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default SideMenu;
