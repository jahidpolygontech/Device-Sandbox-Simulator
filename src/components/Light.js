import React from 'react';
import { useApp } from '../context/AppContext';
import '../styles/Light.css';

const Light = ({ device }) => {
  const { updateDevice, removeDevice } = useApp();
  const { id, settings } = device;

  const colorTemps = [
    { name: 'warm', color: '#FFA500', label: 'Warm' },
    { name: 'neutral', color: '#FFFACD', label: 'Neutral' },
    { name: 'cool', color: '#ADD8E6', label: 'Cool' },
    { name: 'pink', color: '#FFB6C1', label: 'Pink' },
    { name: 'blue', color: '#4169E1', label: 'Blue' }
  ];

  const handlePowerToggle = () => {
    updateDevice(id, {
      settings: { ...settings, power: !settings.power }
    });
  };

  const handleColorChange = (colorTemp) => {
    updateDevice(id, {
      settings: { ...settings, colorTemp }
    });
  };

  const handleBrightnessChange = (e) => {
    updateDevice(id, {
      settings: { ...settings, brightness: parseInt(e.target.value) }
    });
  };

  const getLightIntensity = () => {
    if (!settings.power) return 0;
    return settings.brightness / 100;
  };

  const getLightColor = () => {
    const temp = colorTemps.find(t => t.name === settings.colorTemp);
    return temp ? temp.color : '#FFFFFF';
  };

  const getLightStyle = () => {
    const intensity = getLightIntensity();
    const color = getLightColor();
    
    return {
      opacity: intensity,
      backgroundColor: color,
      boxShadow: settings.power
        ? `0 0 ${20 + intensity * 80}px ${color}, 0 0 ${40 + intensity * 100}px ${color}`
        : 'none'
    };
  };

  return (
    <div className="light-container">
      <div className="device-header">
        <h3>💡 Light Bulb</h3>
        <button className="remove-btn" onClick={() => removeDevice(id)}>×</button>
      </div>

      {/* Visual Representation */}
      <div className="light-visual">
        <div className="light-bulb" style={getLightStyle()}>
          <div className="bulb-filament"></div>
        </div>
        <div className="light-base"></div>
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

        {/* Color Temperature */}
        <div className="control-group">
          <label>Color Temperature</label>
          <div className="color-temps">
            {colorTemps.map(temp => (
              <button
                key={temp.name}
                className={`color-temp-btn ${settings.colorTemp === temp.name ? 'active' : ''}`}
                style={{ 
                  backgroundColor: temp.color,
                  border: settings.colorTemp === temp.name ? '3px solid #333' : '2px solid #ddd'
                }}
                onClick={() => handleColorChange(temp.name)}
                title={temp.label}
              />
            ))}
          </div>
        </div>

        {/* Brightness Slider */}
        <div className="control-group">
          <label>
            Brightness: <span className="value">{settings.brightness}%</span>
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.brightness}
            onChange={handleBrightnessChange}
            className="slider"
            disabled={!settings.power}
          />
        </div>
      </div>
    </div>
  );
};

export default Light;
