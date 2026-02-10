package com.orderplacement.dao;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Database Connection Manager
 * Handles PostgreSQL database connections
 */
public class DatabaseConnection {
    
    private static final Logger LOGGER = Logger.getLogger(DatabaseConnection.class.getName());
    
    // ⚠️ SECURITY WARNING: Database credentials are hardcoded
    // TODO: Move these to environment variables or external configuration file
    // For production, use:
    //   - Environment variables: System.getenv("DB_URL")
    //   - Properties file: loaded from external config
    //   - Secret management service: AWS Secrets Manager, HashiCorp Vault, etc.
    // Database credentials - should be externalized in production
    private static final String DB_URL = "jdbc:postgresql://localhost:5432/order_placement_db";
    private static final String DB_USER = "amitesh"; // Your macOS username
    private static final String DB_PASSWORD = ""; // No password needed for local user
    private static final String DB_DRIVER = "org.postgresql.Driver";
    
    static {
        try {
            // Load PostgreSQL JDBC Driver
            Class.forName(DB_DRIVER);
            LOGGER.info("PostgreSQL JDBC Driver loaded successfully");
        } catch (ClassNotFoundException e) {
            LOGGER.log(Level.SEVERE, "PostgreSQL JDBC Driver not found", e);
            throw new ExceptionInInitializerError("Failed to load PostgreSQL JDBC Driver: " + e.getMessage());
        }
    }
    
    /**
     * Get database connection
     * @return Connection object
     * @throws SQLException if connection fails
     */
    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(DB_URL, DB_USER, DB_PASSWORD);
    }
    
    /**
     * Close database connection
     * @param connection Connection to close
     */
    public static void closeConnection(Connection connection) {
        if (connection != null) {
            try {
                connection.close();
                LOGGER.fine("Database connection closed");
            } catch (SQLException e) {
                LOGGER.log(Level.WARNING, "Error closing connection", e);
            }
        }
    }
    
    /**
     * Test database connection
     * @return true if connection successful
     */
    public static boolean testConnection() {
        try (Connection conn = getConnection()) {
            return conn != null && !conn.isClosed();
        } catch (SQLException e) {
            LOGGER.log(Level.SEVERE, "Database connection test failed", e);
            return false;
        }
    }
}

// Made with Bob
