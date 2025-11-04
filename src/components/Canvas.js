import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { useApp } from '../context/AppContext';
import Light from './Light';
import Fan from './Fan';
import '../styles/Canvas.css';

const Canvas = () => {
  const { devices, clearCanvas, savePreset } = useApp();
  const [presetName, setPresetName] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [saveError, setSaveError] = useState('');

  const { setNodeRef } = useDroppable({
    id: 'canvas-dropzone'
  });

  const handleSavePreset = async () => {
    if (!presetName.trim()) {
      setSaveError('Please enter a preset name');
      return;
    }

    if (devices.length === 0) {
      setSaveError('Add devices to the canvas first');
      return;
    }

    try {
      await savePreset(presetName);
      setPresetName('');
      setShowSaveDialog(false);
      setSaveError('');
    } catch (error) {
      setSaveError('Failed to save preset. Name might already exist.');
    }
  };

  const renderDevice = (device) => {
    switch (device.type) {
      case 'light':
        return <Light key={device.id} device={device} />;
      case 'fan':
        return <Fan key={device.id} device={device} />;
      default:
        return null;
    }
  };

  return (
    <div className="canvas-wrapper">
      {/* Canvas Header */}
      <div className="canvas-header">
        <h2>Testing Canvas</h2>
        <div className="canvas-actions">
          <button 
            className="btn btn-primary"
            onClick={() => setShowSaveDialog(true)}
            disabled={devices.length === 0}
          >
            💾 Save Preset
          </button>
          <button 
            className="btn btn-danger"
            onClick={clearCanvas}
            disabled={devices.length === 0}
          >
            🗑️ Clear Canvas
          </button>
        </div>
      </div>

      {/* Save Preset Dialog */}
      {showSaveDialog && (
        <div className="modal-overlay" onClick={() => setShowSaveDialog(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Save Preset</h3>
            <input
              type="text"
              placeholder="Enter preset name..."
              value={presetName}
              onChange={(e) => {
                setPresetName(e.target.value);
                setSaveError('');
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleSavePreset()}
            />
            {saveError && <p className="error-message">{saveError}</p>}
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleSavePreset}>
                Save
              </button>
              <button className="btn" onClick={() => {
                setShowSaveDialog(false);
                setSaveError('');
                setPresetName('');
              }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Droppable Canvas Area */}
      <div ref={setNodeRef} className="canvas">
        {devices.length === 0 ? (
          <div className="empty-canvas">
            <p>Drag devices or presets here to get started</p>
            <div className="empty-icons">
              <span>💡</span>
              <span>🌀</span>
            </div>
          </div>
        ) : (
          <div className="devices-grid">
            {devices.map(device => renderDevice(device))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Canvas;
