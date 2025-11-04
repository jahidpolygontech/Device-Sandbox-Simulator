<?php
/**
 * Devices API Endpoint
 * Handles CRUD operations for individual devices
 */

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Get all devices or filter by type
        $type = isset($_GET['type']) ? $_GET['type'] : null;
        
        if ($type) {
            $query = "SELECT * FROM devices WHERE type = :type ORDER BY created_at DESC";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':type', $type);
        } else {
            $query = "SELECT * FROM devices ORDER BY created_at DESC";
            $stmt = $db->prepare($query);
        }
        
        $stmt->execute();
        $devices = $stmt->fetchAll();
        
        // Decode JSON settings for each device
        foreach ($devices as &$device) {
            $device['settings'] = json_decode($device['settings'], true);
        }
        
        echo json_encode([
            'success' => true,
            'data' => $devices
        ]);
        break;
    
    case 'POST':
        // Create new device
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['type']) || !isset($data['name']) || !isset($data['settings'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Type, name, and settings are required'
            ]);
            break;
        }
        
        $type = $data['type'];
        $name = $data['name'];
        $settings = json_encode($data['settings']);
        
        try {
            $query = "INSERT INTO devices (type, name, settings) VALUES (:type, :name, :settings)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':type', $type);
            $stmt->bindParam(':name', $name);
            $stmt->bindParam(':settings', $settings);
            
            if ($stmt->execute()) {
                $newId = $db->lastInsertId();
                echo json_encode([
                    'success' => true,
                    'message' => 'Device created successfully',
                    'data' => [
                        'id' => $newId,
                        'type' => $type,
                        'name' => $name,
                        'settings' => json_decode($settings, true)
                    ]
                ]);
            } else {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Failed to create device'
                ]);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
    
    case 'PUT':
        // Update device settings
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['id'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Device ID is required'
            ]);
            break;
        }
        
        $id = $data['id'];
        $updates = [];
        $params = [':id' => $id];
        
        if (isset($data['name'])) {
            $updates[] = "name = :name";
            $params[':name'] = $data['name'];
        }
        
        if (isset($data['settings'])) {
            $updates[] = "settings = :settings";
            $params[':settings'] = json_encode($data['settings']);
        }
        
        if (empty($updates)) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'No fields to update'
            ]);
            break;
        }
        
        try {
            $query = "UPDATE devices SET " . implode(', ', $updates) . " WHERE id = :id";
            $stmt = $db->prepare($query);
            
            if ($stmt->execute($params)) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Device updated successfully'
                ]);
            } else {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Failed to update device'
                ]);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
    
    case 'DELETE':
        // Delete device
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['id'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Device ID is required'
            ]);
            break;
        }
        
        $id = $data['id'];
        
        try {
            $query = "DELETE FROM devices WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $id);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Device deleted successfully'
                ]);
            } else {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Failed to delete device'
                ]);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database error: ' . $e->getMessage()
            ]);
        }
        break;
    
    default:
        http_response_code(405);
        echo json_encode([
            'success' => false,
            'message' => 'Method not allowed'
        ]);
        break;
}
