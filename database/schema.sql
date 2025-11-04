-- Device Sandbox Simulator Database Schema
-- Database: device_simulator

CREATE DATABASE IF NOT EXISTS device_simulator;
USE device_simulator;

-- Table for storing individual devices
CREATE TABLE IF NOT EXISTS devices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    settings JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table for storing presets (collections of devices)
CREATE TABLE IF NOT EXISTS presets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    devices JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample data for testing
INSERT INTO presets (name, description, devices) VALUES
('Evening Setup', 'Warm lighting with gentle fan', 
 '[{"id":"light-1","type":"light","name":"Main Light","settings":{"power":true,"colorTemp":"warm","brightness":60}},{"id":"fan-1","type":"fan","name":"Ceiling Fan","settings":{"power":true,"speed":40}}]'
),
('Full Brightness', 'Maximum light, no fan', 
 '[{"id":"light-1","type":"light","name":"Main Light","settings":{"power":true,"colorTemp":"cool","brightness":100}}]'
);
