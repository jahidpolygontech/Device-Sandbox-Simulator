import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { useApp } from '../context/AppContext';
import '../styles/Sidebar.css';

// Draggable Device Item
const DraggableDevice = ({ type, icon, label }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `new-${type}`,
    data: { type, source: 'device' }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="device-item draggable"
    >
      <span className="device-icon">{icon}</span>
      <span className="device-label">{label}</span>
    </div>
  );
};

// Draggable Preset Item
const DraggablePreset = ({ preset }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `preset-${preset.id}`,
    data: { preset, source: 'preset' }
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="preset-item draggable"
    >
      <div className="preset-info">
        <span className="preset-name">{preset.name}</span>
        <span className="preset-devices-count">
          {preset.devices?.length || 0} device{preset.devices?.length !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
};

const Sidebar = () => {
  const { presets, deletePreset } = useApp();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const handleDeletePreset = (id) => {
    deletePreset(id);
    setShowDeleteConfirm(null);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Device Simulator</h2>
      </div>

      {/* Available Devices */}
      <div className="sidebar-section">
        <h3>Available Devices</h3>
        <div className="devices-list">
          <DraggableDevice type="light" icon="💡" label="Light Bulb" />
          <DraggableDevice type="fan" icon="🌀" label="Ceiling Fan" />
        </div>
        <p className="hint">Drag devices to the canvas →</p>
      </div>

      {/* Saved Presets */}
      <div className="sidebar-section">
        <h3>Saved Presets</h3>
        {presets.length === 0 ? (
          <p className="empty-message">No saved presets yet</p>
        ) : (
          <div className="presets-list">
            {presets.map(preset => (
              <div key={preset.id} className="preset-wrapper">
                <DraggablePreset preset={preset} />
                <button
                  className="delete-preset-btn"
                  onClick={() => setShowDeleteConfirm(preset.id)}
                  title="Delete preset"
                >
                  🗑️
                </button>
                {showDeleteConfirm === preset.id && (
                  <div className="delete-confirm">
                    <p>Delete this preset?</p>
                    <button onClick={() => handleDeletePreset(preset.id)}>Yes</button>
                    <button onClick={() => setShowDeleteConfirm(null)}>No</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        <p className="hint">Drag presets to load →</p>
      </div>
    </div>
  );
};

export default Sidebar;
