import React from 'react';

const ProductDetailsModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const overlayStyle = {
        position: 'fixed',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(4px)',
        zIndex: 1003,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    };

    const modalStyle = {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '16px',
        width: '90%',
        maxWidth: '800px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        position: 'relative'
    };

    const closeButtonStyle = {
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        background: 'none',
        border: 'none',
        fontSize: '2rem',
        cursor: 'pointer',
        color: '#666',
        lineHeight: '1',
        zIndex: 10
    };

    const subheaderStyle = {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--color-primary-dark)',
        marginBottom: '1rem',
        borderBottom: '2px solid var(--color-accent)',
        paddingBottom: '0.5rem',
        marginTop: '1.5rem'
    };

    const listStyle = {
        listStyle: 'none',
        padding: 0
    };

    const listItemStyle = {
        marginBottom: '1rem'
    };

    const itemTitleStyle = {
        fontWeight: '700',
        color: 'var(--color-primary)',
        display: 'block',
        marginBottom: '0.25rem'
    };

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div style={modalStyle} onClick={e => e.stopPropagation()}>
                <button style={closeButtonStyle} onClick={onClose}>&times;</button>

                <h2 className="section-title" style={{ marginBottom: '1rem' }}>Product Details</h2>

                {/* Main Product Components */}
                <div>
                    <h3 style={subheaderStyle}>Product Components</h3>
                    <ul style={listStyle}>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Outer Body</span>
                            Durable, food-grade polymer designed for easy cleaning and moisture resistance.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Manual Lever System</span>
                            Strong internal compression rod enables volume reduction without electricity.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Compression Plate</span>
                            Reinforced conical plate helps release excess liquid and prevents clogging.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Three-Chamber Structure</span>
                            Separate zones for input/compression, digestion, and liquid collection.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Odor Control Layer</span>
                            Internal activated charcoal coating absorbs unpleasant odors.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Drain Tap</span>
                            Allows easy removal of excess liquid (leachate) without opening the unit.
                        </li>
                    </ul>
                </div>

                {/* Booster Sachet Info */}
                <div>
                    <h3 style={subheaderStyle}>Microbial Sachet (Booster)</h3>
                    <p style={{ marginBottom: '1rem', fontStyle: 'italic', fontWeight: '500', color: '#555' }}>
                        "Ecofy uses dry microbial boosters containing naturally occurring bacteria to support odor control and stabilization."
                    </p>

                    <ul style={listStyle}>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>What's Inside?</span>
                            Naturally occurring beneficial bacteria, organic carrier fiber, and natural nutrients.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>How It Works</span>
                            Microbes activate upon contact with moisture from waste to reduce odors and stabilize organic matter.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Safety</span>
                            Non-toxic, safe for households, and requires no direct contact.
                        </li>
                        <li style={listItemStyle}>
                            <span style={itemTitleStyle}>Usage</span>
                            Add once a month for best results. Simple and low effort.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsModal;
