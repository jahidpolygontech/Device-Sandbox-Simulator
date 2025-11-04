import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AppContext = createContext();

// API base URL - update this to match your backend
const API_URL = 'http://localhost:8000';

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [devices, setDevices] = useState([]);
  const [presets, setPresets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load presets from backend on mount
  useEffect(() => {
    loadPresets();
  }, []);

  // API Functions
  const loadPresets = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/presets`);
      if (response.data.success) {
        setPresets(response.data.data);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error loading presets:', err);
    } finally {
      setLoading(false);
    }
  };

  const savePreset = async (name, description = '') => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/api/presets`, {
        name,
        description,
        devices
      });
      
      if (response.data.success) {
        await loadPresets();
        return response.data.data;
      }
    } catch (err) {
      setError(err.message);
      console.error('Error saving preset:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deletePreset = async (id) => {
    try {
      setLoading(true);
      const response = await axios.delete(`${API_URL}/api/presets`, {
        data: { id }
      });
      
      if (response.data.success) {
        await loadPresets();
      }
    } catch (err) {
      setError(err.message);
      console.error('Error deleting preset:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadPresetToCanvas = (preset) => {
    setDevices(preset.devices || []);
  };

  // Device Management
  const addDevice = (device) => {
    setDevices(prev => [...prev, device]);
  };

  const updateDevice = (deviceId, updates) => {
    setDevices(prev =>
      prev.map(device =>
        device.id === deviceId
          ? { ...device, ...updates }
          : device
      )
    );
  };

  const removeDevice = (deviceId) => {
    setDevices(prev => prev.filter(device => device.id !== deviceId));
  };

  const clearCanvas = () => {
    setDevices([]);
  };

  const value = {
    devices,
    presets,
    loading,
    error,
    addDevice,
    updateDevice,
    removeDevice,
    clearCanvas,
    savePreset,
    deletePreset,
    loadPresetToCanvas,
    loadPresets
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
