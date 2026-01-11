import React from 'react';
import { useCart } from '../context/CartContext';
import { useWallet } from '../context/WalletContext';
import { useOrders } from '../context/OrderContext';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cartItems, removeFromCart, cartTotal, clearCart, updateQuantity } = useCart();
    const { balance, deductFunds } = useWallet();

    const { addOrder } = useOrders();

    if (!isOpen) return null;

    const handleCheckout = () => {
        if (cartItems.length === 0) return;

        if (balance >= cartTotal) {
            if (deductFunds(cartTotal)) {
                addOrder(cartItems, cartTotal); // Save order before clearing
                clearCart();
                alert('Purchase successful! Thank you for shopping with Ecofy.');
                onClose();
            } else {
                alert('Transaction failed.');
            }
        } else {
            alert('Insufficient funds in wallet. Please add money.');
        }
    };

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end',
    };

    const drawerStyle = {
        width: '100%',
        maxWidth: '400px',
        backgroundColor: 'white',
        height: '100%',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-4px 0 10px rgba(0,0,0,0.1)',
        position: 'relative' // For close button positioning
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

    const itemStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '1rem',
        borderBottom: '1px solid #eee',
        paddingBottom: '1rem',
    };

    const checkoutBtnStyle = {
        marginTop: 'auto',
        padding: '1rem',
        backgroundColor: 'var(--color-primary)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontWeight: 'bold',
        cursor: 'pointer',
        width: '100%',
        fontSize: '1rem'
    };

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div style={drawerStyle} onClick={e => e.stopPropagation()}>
                <button style={closeButtonStyle} onClick={onClose}>&times;</button>
                <h2 style={{ marginBottom: '1.5rem', borderBottom: '2px solid var(--color-primary)', paddingBottom: '0.5rem', display: 'inline-block' }}>Your Cart</h2>

                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {cartItems.length === 0 ? (
                        <p style={{ color: '#888', textAlign: 'center', marginTop: '2rem' }}>Your cart is empty.</p>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} style={itemStyle}>
                                <div>
                                    <h4 style={{ fontWeight: '600' }}>{item.name}</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                                        ₹{item.price} x {item.quantity}
                                    </p>
                                    <div style={{ marginTop: '0.5rem' }}>
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ marginRight: '5px', padding: '2px 8px' }}>-</button>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '2px 8px' }}>+</button>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>₹{item.price * item.quantity}</div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div style={{ marginTop: '2rem', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        <span>Total:</span>
                        <span>₹{cartTotal}</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: balance < cartTotal ? 'red' : 'green' }}>
                        <span>Wallet Balance:</span>
                        <span>₹{balance}</span>
                    </div>

                    <button
                        style={{ ...checkoutBtnStyle, opacity: cartItems.length === 0 ? 0.6 : 1, cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer' }}
                        onClick={handleCheckout}
                        disabled={cartItems.length === 0}
                    >
                        {balance < cartTotal ? 'Insufficient Funds' : 'Checkout'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;
