import axios from 'axios';

// Base URL for backend API
// Can be configured via .env file:
// - For Tomcat: copy .env.tomcat to .env (port 8080)
// - For Liberty: copy .env.liberty to .env (port 9080)
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/order-placement-backend/api/orders';

/**
 * Service layer for Order operations
 * Communicates with Backend Tier via HTTP
 */
class OrderService {
    
    /**
     * Get all orders
     * @returns {Promise} Array of orders
     */
    getAllOrders() {
        return axios.get(API_BASE_URL)
            .then(response => response.data)
            .catch(error => {
                console.error('Error fetching orders:', error);
                throw error;
            });
    }
    
    /**
     * Get order by ID
     * @param {number} orderId - Order ID
     * @returns {Promise} Order object
     */
    getOrderById(orderId) {
        return axios.get(`${API_BASE_URL}/${orderId}`)
            .then(response => response.data)
            .catch(error => {
                console.error('Error fetching order:', error);
                throw error;
            });
    }
    
    /**
     * Get orders by customer email
     * @param {string} email - Customer email
     * @returns {Promise} Array of orders
     */
    getOrdersByEmail(email) {
        return axios.get(`${API_BASE_URL}?email=${email}`)
            .then(response => response.data)
            .catch(error => {
                console.error('Error fetching customer orders:', error);
                throw error;
            });
    }
    
    /**
     * Create new order
     * @param {Object} orderData - Order data
     * @returns {Promise} Created order object
     */
    createOrder(orderData) {
        return axios.post(API_BASE_URL, orderData)
            .then(response => response.data)
            .catch(error => {
                console.error('Error creating order:', error);
                throw error;
            });
    }
    
    /**
     * Update order status
     * @param {number} orderId - Order ID
     * @param {string} status - New status
     * @returns {Promise} Success message
     */
    updateOrderStatus(orderId, status) {
        return axios.put(`${API_BASE_URL}/${orderId}`, { status })
            .then(response => response.data)
            .catch(error => {
                console.error('Error updating order status:', error);
                throw error;
            });
    }
    
    /**
     * Delete order
     * @param {number} orderId - Order ID
     * @returns {Promise} Success message
     */
    deleteOrder(orderId) {
        return axios.delete(`${API_BASE_URL}/${orderId}`)
            .then(response => response.data)
            .catch(error => {
                console.error('Error deleting order:', error);
                throw error;
            });
    }
}

export default new OrderService();

// Made with Bob
