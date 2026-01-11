import React from 'react';
import { useOrders } from '../context/OrderContext';

const OrdersModal = ({ isOpen, onClose }) => {
    const { orders } = useOrders();

    if (!isOpen) return null;

    const overlayStyle = {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 1002, // Higher than cart/wallet if needed
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    };

    const modalStyle = {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        width: '90%',
        maxWidth: '600px',
        maxHeight: '80vh',
        overflowY: 'auto',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        position: 'relative'
    };

    const closeButtonStyle = {
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        background: 'none',
        border: 'none',
        fontSize: '1.5rem',
        cursor: 'pointer',
        color: '#666'
    };

    const orderCardStyle = {
        border: '1px solid #eee',
        borderRadius: '8px',
        padding: '1rem',
        marginBottom: '1rem',
        backgroundColor: '#f9f9f9'
    };

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div style={modalStyle} onClick={e => e.stopPropagation()}>
                <button style={closeButtonStyle} onClick={onClose}>&times;</button>
                <h2 style={{ marginBottom: '1.5rem', borderBottom: '2px solid var(--color-primary)', paddingBottom: '0.5rem', display: 'inline-block' }}>My Orders</h2>

                {orders.length === 0 ? (
                    <p style={{ color: '#888', textAlign: 'center' }}>No past orders found.</p>
                ) : (
                    orders.map(order => (
                        <div key={order.id} style={orderCardStyle}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                                <span>Order #{order.id}</span>
                                <span>{new Date(order.date).toLocaleDateString()}</span>
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0.5rem 0' }}>
                                {order.items.map((item, index) => (
                                    <li key={index} style={{ fontSize: '0.9rem', color: '#555' }}>
                                        {item.quantity}x {item.name}
                                    </li>
                                ))}
                            </ul>
                            <div style={{ textAlign: 'right', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                Total: ₹{order.total}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default OrdersModal;
