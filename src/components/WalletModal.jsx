import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';

const WalletModal = ({ isOpen, onClose }) => {
    const { balance, addFunds } = useWallet();
    const [amount, setAmount] = useState('');

    if (!isOpen) return null;

    const handleAddFunds = (e) => {
        e.preventDefault();
        const value = Number(amount);
        if (value > 0) {
            addFunds(value);
            setAmount('');
            onClose(); // Optional: close on success, or keep open to see updated balance
        } else {
            alert("Please enter a valid amount.");
        }
    };

    const overlayStyle = {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 1001,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    };

    const modalStyle = {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        width: '90%',
        maxWidth: '400px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        position: 'relative'
    };

    const inputStyle = {
        width: '100%',
        padding: '0.75rem',
        borderRadius: '6px',
        border: '1px solid #ddd',
        marginBottom: '1rem',
        fontSize: '1rem'
    };

    const buttonStyle = {
        width: '100%',
        padding: '0.75rem',
        backgroundColor: 'var(--color-primary)',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontWeight: 'bold',
        cursor: 'pointer',
        fontSize: '1rem'
    };

    const closeButtonStyle = {
        position: 'absolute',
        top: '0.5rem',
        right: '1rem',
        background: 'none',
        border: 'none',
        fontSize: '1.5rem',
        cursor: 'pointer',
        color: '#999'
    };

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div style={modalStyle} onClick={e => e.stopPropagation()}>
                <button style={closeButtonStyle} onClick={onClose}>&times;</button>
                <h2 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--color-text-main)' }}>My Wallet</h2>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <span style={{ fontSize: '0.9rem', color: '#666' }}>Current Balance</span>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>₹{balance}</div>
                </div>

                <form onSubmit={handleAddFunds}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Add Money</label>
                    <input
                        type="number"
                        placeholder="Enter amount (e.g. 500)"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        style={inputStyle}
                        min="1"
                    />
                    <button type="submit" style={buttonStyle}>Add Funds</button>
                </form>
            </div>
        </div>
    );
};

export default WalletModal;
