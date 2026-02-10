package com.orderplacement.servlet;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.math.BigDecimal;
import java.util.List;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.google.gson.Gson;
import com.orderplacement.dao.OrderDAO;
import com.orderplacement.model.Order;

/**
 * Servlet for handling Order operations
 * This is the Backend/Business Logic Tier
 * Handles HTTP requests from frontend and communicates with database
 */
@WebServlet("/api/orders/*")
public class OrderServlet extends HttpServlet {
    
    private OrderDAO orderDAO;
    private Gson gson;
    
    @Override
    public void init() throws ServletException {
        orderDAO = new OrderDAO();
        gson = new Gson();
        System.out.println("OrderServlet initialized");
    }
    
    /**
     * Handle GET requests - Retrieve orders
     * GET /api/orders - Get all orders
     * GET /api/orders/{id} - Get order by ID
     * GET /api/orders?email={email} - Get orders by customer email
     */
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        // Enable CORS for frontend
        response.setHeader("Access-Control-Allow-Origin", "*");
        
        PrintWriter out = response.getWriter();
        String pathInfo = request.getPathInfo();
        
        try {
            if (pathInfo == null || pathInfo.equals("/")) {
                // Get all orders or filter by email
                String email = request.getParameter("email");
                
                if (email != null && !email.isEmpty()) {
                    List<Order> orders = orderDAO.getOrdersByCustomerEmail(email);
                    out.print(gson.toJson(orders));
                } else {
                    List<Order> orders = orderDAO.getAllOrders();
                    out.print(gson.toJson(orders));
                }
                response.setStatus(HttpServletResponse.SC_OK);
            } else {
                // Get order by ID
                String[] splits = pathInfo.split("/");
                if (splits.length > 1) {
                    int orderId = Integer.parseInt(splits[1]);
                    Order order = orderDAO.getOrderById(orderId);
                    
                    if (order != null) {
                        out.print(gson.toJson(order));
                        response.setStatus(HttpServletResponse.SC_OK);
                    } else {
                        response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                        out.print("{\"error\": \"Order not found\"}");
                    }
                }
            }
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            out.print("{\"error\": \"" + e.getMessage() + "\"}");
            e.printStackTrace();
        }
    }
    
    /**
     * Handle POST requests - Create new order
     * POST /api/orders - Create new order
     */
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        // Enable CORS
        response.setHeader("Access-Control-Allow-Origin", "*");
        
        PrintWriter out = response.getWriter();
        
        try {
            // Read JSON from request body
            StringBuilder sb = new StringBuilder();
            BufferedReader reader = request.getReader();
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }
            
            // Parse JSON to Order object
            Order order = gson.fromJson(sb.toString(), Order.class);
            
            // Validate required fields
            if (order == null || order.getCustomerName() == null || order.getCustomerName().trim().isEmpty() ||
                order.getCustomerEmail() == null || order.getCustomerEmail().trim().isEmpty() ||
                order.getProductName() == null || order.getProductName().trim().isEmpty() ||
                order.getUnitPrice() == null || order.getUnitPrice().compareTo(BigDecimal.ZERO) <= 0 ||
                order.getQuantity() <= 0 ||
                order.getDeliveryAddress() == null || order.getDeliveryAddress().trim().isEmpty() ||
                order.getPhoneNumber() == null || order.getPhoneNumber().trim().isEmpty()) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                out.print("{\"error\": \"Missing or invalid required fields\"}");
                return;
            }
            
            // Calculate total amount
            BigDecimal total = order.getUnitPrice().multiply(new BigDecimal(order.getQuantity()));
            order.setTotalAmount(total);
            
            // Save to database
            int orderId = orderDAO.createOrder(order);
            
            if (orderId > 0) {
                order.setOrderId(orderId);
                response.setStatus(HttpServletResponse.SC_CREATED);
                out.print(gson.toJson(order));
            } else {
                response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
                out.print("{\"error\": \"Failed to create order\"}");
            }
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.print("{\"error\": \"" + e.getMessage() + "\"}");
            e.printStackTrace();
        }
    }
    
    /**
     * Handle PUT requests - Update order status
     * PUT /api/orders/{id} - Update order status
     */
    @Override
    protected void doPut(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        // Enable CORS
        response.setHeader("Access-Control-Allow-Origin", "*");
        
        PrintWriter out = response.getWriter();
        String pathInfo = request.getPathInfo();
        
        try {
            if (pathInfo != null) {
                String[] splits = pathInfo.split("/");
                if (splits.length > 1) {
                    int orderId = Integer.parseInt(splits[1]);
                    
                    // Read JSON from request body
                    StringBuilder sb = new StringBuilder();
                    BufferedReader reader = request.getReader();
                    String line;
                    while ((line = reader.readLine()) != null) {
                        sb.append(line);
                    }
                    
                    // Parse status from JSON
                    String json = sb.toString();
                    String status = gson.fromJson(json, StatusUpdate.class).getStatus();
                    
                    boolean updated = orderDAO.updateOrderStatus(orderId, status);
                    
                    if (updated) {
                        response.setStatus(HttpServletResponse.SC_OK);
                        out.print("{\"message\": \"Order status updated successfully\"}");
                    } else {
                        response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                        out.print("{\"error\": \"Order not found\"}");
                    }
                }
            }
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.print("{\"error\": \"" + e.getMessage() + "\"}");
            e.printStackTrace();
        }
    }
    
    /**
     * Handle DELETE requests - Delete order
     * DELETE /api/orders/{id} - Delete order
     */
    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        // Enable CORS
        response.setHeader("Access-Control-Allow-Origin", "*");
        
        PrintWriter out = response.getWriter();
        String pathInfo = request.getPathInfo();
        
        try {
            if (pathInfo != null) {
                String[] splits = pathInfo.split("/");
                if (splits.length > 1) {
                    int orderId = Integer.parseInt(splits[1]);
                    boolean deleted = orderDAO.deleteOrder(orderId);
                    
                    if (deleted) {
                        response.setStatus(HttpServletResponse.SC_OK);
                        out.print("{\"message\": \"Order deleted successfully\"}");
                    } else {
                        response.setStatus(HttpServletResponse.SC_NOT_FOUND);
                        out.print("{\"error\": \"Order not found\"}");
                    }
                }
            }
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            out.print("{\"error\": \"" + e.getMessage() + "\"}");
            e.printStackTrace();
        }
    }
    
    /**
     * Handle OPTIONS requests for CORS preflight
     */
    @Override
    protected void doOptions(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setStatus(HttpServletResponse.SC_OK);
    }
    
    /**
     * Helper class for status updates
     * Note: setStatus() is used by Gson during JSON deserialization via reflection
     */
    private static class StatusUpdate {
        private String status;
        
        public String getStatus() {
            return status;
        }
        
        /**
         * Setter used by Gson for JSON deserialization
         * @param status the order status to set
         */
        public void setStatus(String status) {
            this.status = status;
        }
    }
}

// Made with Bob
