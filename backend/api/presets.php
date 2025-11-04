<?php
/**
 * Presets API Endpoint
 * Handles CRUD operations for device presets
 */

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        // Get all presets or a specific preset by ID
        $id = isset($_GET['id']) ? intval($_GET['id']) : null;
        
        if ($id) {
            // Get specific preset
            $query = "SELECT * FROM presets WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $id);
            $stmt->execute();
            
            $preset = $stmt->fetch();
            
            if ($preset) {
                $preset['devices'] = json_decode($preset['devices'], true);
                echo json_encode([
                    'success' => true,
                    'data' => $preset
                ]);
            } else {
                http_response_code(404);
                echo json_encode([
                    'success' => false,
                    'message' => 'Preset not found'
                ]);
            }
        } else {
            // Get all presets
            $query = "SELECT * FROM presets ORDER BY created_at DESC";
            $stmt = $db->prepare($query);
            $stmt->execute();
            
            $presets = $stmt->fetchAll();
            
            // Decode JSON devices for each preset
            foreach ($presets as &$preset) {
                $preset['devices'] = json_decode($preset['devices'], true);
            }
            
            echo json_encode([
                'success' => true,
                'data' => $presets
            ]);
        }
        break;
    
    case 'POST':
        // Create new preset
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['name']) || !isset($data['devices'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Name and devices are required'
            ]);
            break;
        }
        
        $name = $data['name'];
        $description = isset($data['description']) ? $data['description'] : '';
        $devices = json_encode($data['devices']);
        
        try {
            $query = "INSERT INTO presets (name, description, devices) VALUES (:name, :description, :devices)";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':name', $name);
            $stmt->bindParam(':description', $description);
            $stmt->bindParam(':devices', $devices);
            
            if ($stmt->execute()) {
                $newId = $db->lastInsertId();
                echo json_encode([
                    'success' => true,
                    'message' => 'Preset created successfully',
                    'data' => [
                        'id' => $newId,
                        'name' => $name,
                        'description' => $description,
                        'devices' => json_decode($devices, true)
                    ]
                ]);
            } else {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Failed to create preset'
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
        // Update existing preset
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['id'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Preset ID is required'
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
        
        if (isset($data['description'])) {
            $updates[] = "description = :description";
            $params[':description'] = $data['description'];
        }
        
        if (isset($data['devices'])) {
            $updates[] = "devices = :devices";
            $params[':devices'] = json_encode($data['devices']);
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
            $query = "UPDATE presets SET " . implode(', ', $updates) . " WHERE id = :id";
            $stmt = $db->prepare($query);
            
            if ($stmt->execute($params)) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Preset updated successfully'
                ]);
            } else {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Failed to update preset'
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
        // Delete preset
        $data = json_decode(file_get_contents("php://input"), true);
        
        if (!isset($data['id'])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Preset ID is required'
            ]);
            break;
        }
        
        $id = $data['id'];
        
        try {
            $query = "DELETE FROM presets WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':id', $id);
            
            if ($stmt->execute()) {
                echo json_encode([
                    'success' => true,
                    'message' => 'Preset deleted successfully'
                ]);
            } else {
                http_response_code(500);
                echo json_encode([
                    'success' => false,
                    'message' => 'Failed to delete preset'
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
