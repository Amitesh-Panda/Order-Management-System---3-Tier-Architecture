import React, { useState, useEffect } from 'react';
import orderService from '../services/orderService';

/**
 * Order List Component
 * Displays all orders and allows status updates
 */
function OrderList({ refreshTrigger }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [updatingOrderId, setUpdatingOrderId] = useState(null);
    
    useEffect(() => {
        fetchOrders();
    }, [refreshTrigger]);
    
    const fetchOrders = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await orderService.getAllOrders();
            setOrders(data);
        } catch (err) {
            setError('Failed to fetch orders. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    const handleStatusUpdate = async (orderId, newStatus) => {
        setUpdatingOrderId(orderId);
        try {
            await orderService.updateOrderStatus(orderId, newStatus);
            // Refresh orders list
            await fetchOrders();
        } catch (err) {
            setError('Failed to update order status.');
            console.error(err);
        } finally {
            setUpdatingOrderId(null);
        }
    };
    
    const handleDelete = async (orderId) => {
        if (window.confirm('Are you sure you want to delete this order?')) {
            try {
                await orderService.deleteOrder(orderId);
                await fetchOrders();
            } catch (err) {
                setError('Failed to delete order.');
                console.error(err);
            }
        }
    };
    
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    
    const getStatusColor = (status) => {
        const colors = {
            'PENDING': '#ffc107',
            'CONFIRMED': '#17a2b8',
            'SHIPPED': '#007bff',
            'DELIVERED': '#28a745',
            'CANCELLED': '#dc3545'
        };
        return colors[status] || '#6c757d';
    };
    
    if (loading) {
        return <div style={styles.loading}>Loading orders...</div>;
    }
    
    if (error) {
        return <div style={styles.error}>{error}</div>;
    }
    
    if (orders.length === 0) {
        return <div style={styles.empty}>No orders found. Create your first order!</div>;
    }
    
    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Order List ({orders.length})</h2>
            
            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.headerRow}>
                            <th style={styles.th}>Order ID</th>
                            <th style={styles.th}>Customer</th>
                            <th style={styles.th}>Product</th>
                            <th style={styles.th}>Quantity</th>
                            <th style={styles.th}>Total Amount</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Order Date</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.orderId} style={styles.row}>
                                <td style={styles.td}>{order.orderId}</td>
                                <td style={styles.td}>
                                    <div style={styles.customerInfo}>
                                        <strong>{order.customerName}</strong>
                                        <small style={styles.email}>{order.customerEmail}</small>
                                    </div>
                                </td>
                                <td style={styles.td}>{order.productName}</td>
                                <td style={styles.td}>{order.quantity}</td>
                                <td style={styles.td}>₹{order.totalAmount ? order.totalAmount.toFixed(2) : '0.00'}</td>
                                <td style={styles.td}>
                                    <span style={{
                                        ...styles.statusBadge,
                                        backgroundColor: getStatusColor(order.orderStatus)
                                    }}>
                                        {order.orderStatus}
                                    </span>
                                </td>
                                <td style={styles.td}>{formatDate(order.orderDate)}</td>
                                <td style={styles.td}>
                                    <div style={styles.actions}>
                                        <select
                                            value={order.orderStatus}
                                            onChange={(e) => handleStatusUpdate(order.orderId, e.target.value)}
                                            disabled={updatingOrderId === order.orderId}
                                            style={styles.select}
                                        >
                                            <option value="PENDING">PENDING</option>
                                            <option value="CONFIRMED">CONFIRMED</option>
                                            <option value="SHIPPED">SHIPPED</option>
                                            <option value="DELIVERED">DELIVERED</option>
                                            <option value="CANCELLED">CANCELLED</option>
                                        </select>
                                        <button
                                            onClick={() => handleDelete(order.orderId)}
                                            style={styles.deleteButton}
                                            title="Delete Order"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

const styles = {
    container: {
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    title: {
        fontSize: '24px',
        marginBottom: '20px',
        color: '#333'
    },
    tableContainer: {
        overflowX: 'auto'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: '14px'
    },
    headerRow: {
        backgroundColor: '#f8f9fa'
    },
    th: {
        padding: '12px',
        textAlign: 'left',
        fontWeight: '600',
        color: '#495057',
        borderBottom: '2px solid #dee2e6'
    },
    row: {
        borderBottom: '1px solid #dee2e6',
        transition: 'background-color 0.2s'
    },
    td: {
        padding: '12px',
        verticalAlign: 'middle'
    },
    customerInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
    },
    email: {
        color: '#6c757d',
        fontSize: '12px'
    },
    statusBadge: {
        padding: '4px 12px',
        borderRadius: '12px',
        color: '#fff',
        fontSize: '12px',
        fontWeight: '600',
        display: 'inline-block'
    },
    actions: {
        display: 'flex',
        gap: '8px',
        alignItems: 'center'
    },
    select: {
        padding: '6px 10px',
        fontSize: '12px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        cursor: 'pointer',
        outline: 'none'
    },
    deleteButton: {
        padding: '6px 10px',
        fontSize: '16px',
        border: 'none',
        backgroundColor: 'transparent',
        cursor: 'pointer',
        borderRadius: '4px',
        transition: 'background-color 0.2s'
    },
    loading: {
        textAlign: 'center',
        padding: '40px',
        fontSize: '18px',
        color: '#6c757d'
    },
    error: {
        padding: '20px',
        backgroundColor: '#f8d7da',
        color: '#721c24',
        borderRadius: '4px',
        textAlign: 'center'
    },
    empty: {
        textAlign: 'center',
        padding: '40px',
        fontSize: '18px',
        color: '#6c757d',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px'
    }
};

export default OrderList;

// Made with Bob
