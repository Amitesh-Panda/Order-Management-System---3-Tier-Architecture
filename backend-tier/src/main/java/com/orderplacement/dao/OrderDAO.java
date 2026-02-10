package com.orderplacement.dao;

import com.orderplacement.model.Order;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

/**
 * Data Access Object for Order operations
 * Handles all database CRUD operations for orders
 */
public class OrderDAO {
    
    /**
     * Create a new order in the database
     * @param order Order object to insert
     * @return Generated order ID, or -1 if failed
     */
    public int createOrder(Order order) {
        String sql = "INSERT INTO orders (customer_name, customer_email, product_name, quantity, " +
                     "unit_price, total_amount, delivery_address, phone_number, order_status) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            
            pstmt.setString(1, order.getCustomerName());
            pstmt.setString(2, order.getCustomerEmail());
            pstmt.setString(3, order.getProductName());
            pstmt.setInt(4, order.getQuantity());
            pstmt.setBigDecimal(5, order.getUnitPrice());
            pstmt.setBigDecimal(6, order.getTotalAmount());
            pstmt.setString(7, order.getDeliveryAddress());
            pstmt.setString(8, order.getPhoneNumber());
            pstmt.setString(9, "PENDING");
            
            int affectedRows = pstmt.executeUpdate();
            
            if (affectedRows > 0) {
                try (ResultSet rs = pstmt.getGeneratedKeys()) {
                    if (rs.next()) {
                        return rs.getInt(1);
                    }
                }
            }
        } catch (SQLException e) {
            System.err.println("Error creating order: " + e.getMessage());
            e.printStackTrace();
        }
        return -1;
    }
    
    /**
     * Retrieve an order by ID
     * @param orderId Order ID to retrieve
     * @return Order object or null if not found
     */
    public Order getOrderById(int orderId) {
        String sql = "SELECT * FROM orders WHERE order_id = ?";
        
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setInt(1, orderId);
            
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return extractOrderFromResultSet(rs);
                }
            }
        } catch (SQLException e) {
            System.err.println("Error retrieving order: " + e.getMessage());
            e.printStackTrace();
        }
        return null;
    }
    
    /**
     * Retrieve all orders
     * @return List of all orders
     */
    public List<Order> getAllOrders() {
        List<Order> orders = new ArrayList<>();
        String sql = "SELECT * FROM orders ORDER BY order_date DESC";
        
        try (Connection conn = DatabaseConnection.getConnection();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(sql)) {
            
            while (rs.next()) {
                orders.add(extractOrderFromResultSet(rs));
            }
        } catch (SQLException e) {
            System.err.println("Error retrieving orders: " + e.getMessage());
            e.printStackTrace();
        }
        return orders;
    }
    
    /**
     * Update order status
     * @param orderId Order ID to update
     * @param status New status
     * @return true if successful
     */
    public boolean updateOrderStatus(int orderId, String status) {
        String sql = "UPDATE orders SET order_status = ? WHERE order_id = ?";
        
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setString(1, status);
            pstmt.setInt(2, orderId);
            
            return pstmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error updating order status: " + e.getMessage());
            e.printStackTrace();
        }
        return false;
    }
    
    /**
     * Delete an order
     * @param orderId Order ID to delete
     * @return true if successful
     */
    public boolean deleteOrder(int orderId) {
        String sql = "DELETE FROM orders WHERE order_id = ?";
        
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setInt(1, orderId);
            return pstmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error deleting order: " + e.getMessage());
            e.printStackTrace();
        }
        return false;
    }
    
    /**
     * Get orders by customer email
     * @param email Customer email
     * @return List of orders for the customer
     */
    public List<Order> getOrdersByCustomerEmail(String email) {
        List<Order> orders = new ArrayList<>();
        String sql = "SELECT * FROM orders WHERE customer_email = ? ORDER BY order_date DESC";
        
        try (Connection conn = DatabaseConnection.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            
            pstmt.setString(1, email);
            
            try (ResultSet rs = pstmt.executeQuery()) {
                while (rs.next()) {
                    orders.add(extractOrderFromResultSet(rs));
                }
            }
        } catch (SQLException e) {
            System.err.println("Error retrieving customer orders: " + e.getMessage());
            e.printStackTrace();
        }
        return orders;
    }
    
    /**
     * Extract Order object from ResultSet
     * @param rs ResultSet containing order data
     * @return Order object
     * @throws SQLException if data extraction fails
     */
    private Order extractOrderFromResultSet(ResultSet rs) throws SQLException {
        Order order = new Order();
        order.setOrderId(rs.getInt("order_id"));
        order.setCustomerName(rs.getString("customer_name"));
        order.setCustomerEmail(rs.getString("customer_email"));
        order.setProductName(rs.getString("product_name"));
        order.setQuantity(rs.getInt("quantity"));
        order.setUnitPrice(rs.getBigDecimal("unit_price"));
        order.setTotalAmount(rs.getBigDecimal("total_amount"));
        order.setOrderStatus(rs.getString("order_status"));
        order.setOrderDate(rs.getTimestamp("order_date"));
        order.setDeliveryAddress(rs.getString("delivery_address"));
        order.setPhoneNumber(rs.getString("phone_number"));
        return order;
    }
}

// Made with Bob
