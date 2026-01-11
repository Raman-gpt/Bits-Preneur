import React from 'react';
import { useNotification } from '../context/NotificationContext';

const NotificationToast = () => {
    const { notification } = useNotification();

    if (!notification) return null;

    const style = {
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: notification.type === 'error' ? '#f44336' : 'var(--color-primary)',
        color: 'white',
        padding: '1rem 2rem',
        borderRadius: '50px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        zIndex: 2000,
        fontWeight: '600',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        animation: 'fadeInOut 0.3s ease'
    };

    return (
        <div style={style}>
            {notification.type === 'success' && <span>✅</span>}
            {notification.message}
        </div>
    );
};

export default NotificationToast;
