<?php
/**
 * Database Configuration
 * Update these values according to your MySQL setup
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'device_simulator');
define('DB_USER', 'root');
define('DB_PASS', '');

class Database {
    private $connection;
    
    /**
     * Get database connection
     * @return PDO
     */
    public function getConnection() {
        $this->connection = null;
        
        try {
            $this->connection = new PDO(
                "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME,
                DB_USER,
                DB_PASS
            );
            $this->connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->connection->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        } catch(PDOException $e) {
            echo json_encode([
                'success' => false,
                'message' => 'Connection Error: ' . $e->getMessage()
            ]);
            exit();
        }
        
        return $this->connection;
    }
}
