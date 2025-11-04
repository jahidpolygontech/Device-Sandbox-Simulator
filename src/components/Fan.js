import React from 'react';
import { useApp } from '../context/AppContext';
import '../styles/Fan.css';

const Fan = ({ device }) => {
  const { updateDevice, removeDevice } = useApp();
  const { id, settings } = device;

  const handlePowerToggle = () => {
    updateDevice(id, {
      settings: { ...settings, power: !settings.power }
    });
  };

  const handleSpeedChange = (e) => {
    updateDevice(id, {
      settings: { ...settings, speed: parseInt(e.target.value) }
    });
  };

  const getRotationSpeed = () => {
    if (!settings.power) return 0;
    // Map speed 0-100 to rotation duration 5s-0.5s
    const duration = 5 - (settings.speed / 100) * 4.5;
    return duration;
  };

  const getSpeedLevel = () => {
    if (!settings.power) return 'Off';
    if (settings.speed < 25) return 'Low';
    if (settings.speed < 50) return 'Medium-Low';
    if (settings.speed < 75) return 'Medium-High';
    return 'High';
  };

  return (
    <div className="fan-container">
      <div className="device-header">
        <h3>🌀 Ceiling Fan</h3>
        <button className="remove-btn" onClick={() => removeDevice(id)}>×</button>
      </div>

      {/* Visual Representation */}
      <div className="fan-visual">
        <div className="fan-mount"></div>
        <div 
          className={`fan-blades ${settings.power ? 'spinning' : ''}`}
          style={{
            animationDuration: `${getRotationSpeed()}s`
          }}
        >
          <div className="blade blade-1"></div>
          <div className="blade blade-2"></div>
          <div className="blade blade-3"></div>
          <div className="blade blade-4"></div>
        </div>
        <div className="fan-center"></div>
        {settings.power && (
          <div className="fan-indicator">
            {getSpeedLevel()}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="device-controls">
        {/* Power Toggle */}
        <div className="control-group">
          <label>Power</label>
          <button 
            className={`power-btn ${settings.power ? 'active' : ''}`}
            onClick={handlePowerToggle}
          >
            {settings.power ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Speed Slider */}
        <div className="control-group">
          <label>
            Speed: <span className="value">{settings.speed}%</span>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.speed}
            onChange={handleSpeedChange}
            className="slider"
            disabled={!settings.power}
          />
          <div className="speed-labels">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fan;
