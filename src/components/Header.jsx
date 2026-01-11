import React from 'react';
import { useCart } from '../context/CartContext';
import { useWallet } from '../context/WalletContext';
import logoFull from '../assets/logo_full.png';

const Header = ({ onOpenCart, onOpenWallet, onOpenOrders }) => {
    const { cartCount } = useCart();
    const { balance } = useWallet();

    const headerStyle = {
        padding: '1.5rem 0',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(8px)',
        zIndex: 100
    };

    const navContainerStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    };

    const logoStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        cursor: 'pointer'
    };

    const actionContainerStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem'
    };

    const ordersButtonStyle = {
        fontSize: '0.9rem',
        fontWeight: '600',
        color: 'var(--color-primary)',
        cursor: 'pointer',
        borderBottom: '2px solid transparent',
        transition: 'all 0.2s',
        display: 'flex',
        alignItems: 'center'
    };

    const walletStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.5rem 1rem',
        borderRadius: '20px',
        backgroundColor: 'var(--color-bg-secondary)',
        fontSize: '0.9rem',
        fontWeight: '600',
        color: 'var(--color-text-main)',
        cursor: 'pointer',
        border: '1px solid var(--color-border)'
    };

    const cartStyle = {
        position: 'relative',
        cursor: 'pointer',
        fontSize: '1.2rem',
        color: 'var(--color-primary)'
    };

    const badgeStyle = {
        position: 'absolute',
        top: '-8px',
        right: '-8px',
        backgroundColor: 'var(--color-primary)',
        color: 'white',
        fontSize: '0.7rem',
        width: '18px',
        height: '18px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold'
    };

    return (
        <header style={headerStyle}>
            <div className="container" style={navContainerStyle}>
                <div style={logoStyle}>
                    <img src={logoFull} alt="Ecofy" style={{ height: '50px', objectFit: 'contain' }} />
                </div>

                <div style={actionContainerStyle}>
                    <div style={ordersButtonStyle} onClick={onOpenOrders}>
                        📋 My Orders
                    </div>

                    <div style={walletStyle} onClick={onOpenWallet}>
                        <span>👛</span>
                        <span>₹{balance}</span>
                    </div>

                    <div style={cartStyle} onClick={onOpenCart}>
                        <span>🛒</span>
                        {cartCount > 0 && <div style={badgeStyle}>{cartCount}</div>}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
