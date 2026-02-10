import React, { useState } from 'react';
import orderService from '../services/orderService';

/**
 * Order Form Component
 * Allows users to create new orders
 */
function OrderForm({ onOrderCreated }) {
    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        productName: '',
        quantity: 1,
        unitPrice: '',
        deliveryAddress: '',
        phoneNumber: ''
    });
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');
        
        try {
            const orderData = {
                ...formData,
                quantity: parseInt(formData.quantity),
                unitPrice: parseFloat(formData.unitPrice)
            };
            
            const createdOrder = await orderService.createOrder(orderData);
            setSuccess(`Order created successfully! Order ID: ${createdOrder.orderId}`);
            
            // Reset form
            setFormData({
                customerName: '',
                customerEmail: '',
                productName: '',
                quantity: 1,
                unitPrice: '',
                deliveryAddress: '',
                phoneNumber: ''
            });
            
            // Notify parent component
            if (onOrderCreated) {
                onOrderCreated(createdOrder);
            }
        } catch (err) {
            setError('Failed to create order. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Create New Order</h2>
            
            {error && <div style={styles.error}>{error}</div>}
            {success && <div style={styles.success}>{success}</div>}
            
            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Customer Name *</label>
                    <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        required
                        style={styles.input}
                        placeholder="Enter customer name"
                    />
                </div>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Customer Email *</label>
                    <input
                        type="email"
                        name="customerEmail"
                        value={formData.customerEmail}
                        onChange={handleChange}
                        required
                        style={styles.input}
                        placeholder="customer@example.com"
                    />
                </div>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Product Name *</label>
                    <input
                        type="text"
                        name="productName"
                        value={formData.productName}
                        onChange={handleChange}
                        required
                        style={styles.input}
                        placeholder="Enter product name"
                    />
                </div>
                
                <div style={styles.row}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Quantity *</label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                            min="1"
                            style={styles.input}
                        />
                    </div>
                    
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Unit Price (₹) *</label>
                        <input
                            type="number"
                            name="unitPrice"
                            value={formData.unitPrice}
                            onChange={handleChange}
                            required
                            min="0"
                            step="0.01"
                            style={styles.input}
                            placeholder="0.00"
                        />
                    </div>
                </div>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Delivery Address *</label>
                    <textarea
                        name="deliveryAddress"
                        value={formData.deliveryAddress}
                        onChange={handleChange}
                        required
                        style={{...styles.input, ...styles.textarea}}
                        placeholder="Enter delivery address"
                    />
                </div>
                
                <div style={styles.formGroup}>
                    <label style={styles.label}>Phone Number *</label>
                    <input
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        required
                        style={styles.input}
                        placeholder="9876543210"
                    />
                </div>
                
                <button 
                    type="submit" 
                    disabled={loading}
                    style={{...styles.button, ...(loading ? styles.buttonDisabled : {})}}
                >
                    {loading ? 'Creating Order...' : 'Create Order'}
                </button>
            </form>
        </div>
    );
}

const styles = {
    container: {
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginBottom: '30px'
    },
    title: {
        fontSize: '24px',
        marginBottom: '20px',
        color: '#333'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
    },
    formGroup: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1
    },
    label: {
        fontSize: '14px',
        fontWeight: '600',
        marginBottom: '5px',
        color: '#555'
    },
    input: {
        padding: '10px',
        fontSize: '14px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        outline: 'none',
        transition: 'border-color 0.3s'
    },
    textarea: {
        minHeight: '80px',
        resize: 'vertical'
    },
    row: {
        display: 'flex',
        gap: '15px'
    },
    button: {
        padding: '12px 24px',
        fontSize: '16px',
        fontWeight: '600',
        color: '#fff',
        backgroundColor: '#007bff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
        marginTop: '10px'
    },
    buttonDisabled: {
        backgroundColor: '#6c757d',
        cursor: 'not-allowed'
    },
    error: {
        padding: '10px',
        backgroundColor: '#f8d7da',
        color: '#721c24',
        borderRadius: '4px',
        marginBottom: '15px'
    },
    success: {
        padding: '10px',
        backgroundColor: '#d4edda',
        color: '#155724',
        borderRadius: '4px',
        marginBottom: '15px'
    }
};

export default OrderForm;

// Made with Bob
