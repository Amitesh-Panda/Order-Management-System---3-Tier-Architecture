import React, { useState } from 'react';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';

/**
 * Main App Component
 * Frontend Tier - Presentation Layer
 */
function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    
    const handleOrderCreated = () => {
        // Trigger refresh of order list
        setRefreshTrigger(prev => prev + 1);
    };
    
    return (
        <div style={styles.app}>
            <header style={styles.header}>
                <h1 style={styles.headerTitle}>📦 Order Placement System</h1>
                <p style={styles.headerSubtitle}>3-Tier Architecture Demo</p>
            </header>
            
            <main style={styles.main}>
                <div style={styles.tierInfo}>
                    <div style={styles.tierBadge}>
                        <span style={styles.tierLabel}>Frontend Tier</span>
                        <span style={styles.tierTech}>React</span>
                    </div>
                    <span style={styles.arrow}>→</span>
                    <div style={styles.tierBadge}>
                        <span style={styles.tierLabel}>Backend Tier</span>
                        <span style={styles.tierTech}>Java Servlets</span>
                    </div>
                    <span style={styles.arrow}>→</span>
                    <div style={styles.tierBadge}>
                        <span style={styles.tierLabel}>Database Tier</span>
                        <span style={styles.tierTech}>PostgreSQL</span>
                    </div>
                </div>
                
                <OrderForm onOrderCreated={handleOrderCreated} />
                <OrderList refreshTrigger={refreshTrigger} />
            </main>
            
            <footer style={styles.footer}>
                <p>© 2024 Order Placement System | 3-Tier Architecture</p>
            </footer>
        </div>
    );
}

const styles = {
    app: {
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        flexDirection: 'column'
    },
    header: {
        backgroundColor: '#007bff',
        color: '#fff',
        padding: '30px 20px',
        textAlign: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    headerTitle: {
        margin: 0,
        fontSize: '36px',
        fontWeight: '700'
    },
    headerSubtitle: {
        margin: '10px 0 0 0',
        fontSize: '16px',
        opacity: 0.9
    },
    main: {
        flex: 1,
        maxWidth: '1400px',
        width: '100%',
        margin: '0 auto',
        padding: '30px 20px'
    },
    tierInfo: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px',
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        flexWrap: 'wrap'
    },
    tierBadge: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        padding: '15px 25px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '2px solid #007bff'
    },
    tierLabel: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#495057'
    },
    tierTech: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#007bff'
    },
    arrow: {
        fontSize: '24px',
        color: '#007bff',
        fontWeight: '700'
    },
    footer: {
        backgroundColor: '#343a40',
        color: '#fff',
        padding: '20px',
        textAlign: 'center',
        marginTop: '40px'
    }
};

export default App;

// Made with Bob
