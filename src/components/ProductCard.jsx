import React from 'react';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';

const ProductCard = ({ product, onCardClick }) => {
    const { addToCart } = useCart();
    const { showNotification } = useNotification();
    const isComingSoon = product.status === 'coming_soon';

    // ... styles remain same ...
    const cardStyle = {
        border: '1px solid var(--color-border)',
        borderRadius: '12px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-bg-card)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        cursor: isComingSoon ? 'default' : 'pointer',
        opacity: isComingSoon ? 0.7 : 1,
    };

    const imageStyle = {
        width: '100%',
        height: '220px',
        objectFit: 'contain',
        backgroundColor: '#FFFFFF',
        padding: '10px'
    };

    const contentStyle = {
        padding: '1.5rem',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
    };

    const titleStyle = {
        fontSize: '1.25rem',
        fontWeight: '600',
        marginBottom: '0.5rem',
        color: 'var(--color-text-main)',
    };

    const priceStyle = {
        fontSize: '1.1rem',
        fontWeight: '700',
        color: 'var(--color-primary)',
        marginBottom: '1rem',
    };

    const buttonStyle = {
        marginTop: 'auto',
        padding: '0.75rem',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: isComingSoon ? '#ccc' : 'var(--color-primary)',
        color: 'white',
        fontWeight: '600',
        cursor: isComingSoon ? 'not-allowed' : 'pointer',
        transition: 'background-color 0.2s',
    };

    const handleAddToCart = (e) => {
        e.stopPropagation();
        if (!isComingSoon) {
            addToCart(product);
            showNotification(`Added ${product.name} to cart!`);
        }
    };

    return (
        <div style={cardStyle} className="product-card" onClick={() => onCardClick && onCardClick(product)}>
            {product.image ? (
                <img src={product.image} alt={product.name} style={imageStyle} />
            ) : (
                <div style={{ ...imageStyle, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>
                    {isComingSoon ? 'Coming Soon' : 'Image Placeholder'}
                </div>
            )}
            <div style={contentStyle}>
                <h3 style={titleStyle}>{product.name}</h3>
                <p style={{ marginBottom: '1rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    {product.description}
                </p>
                {!isComingSoon && (
                    <div style={priceStyle}>
                        {product.originalPrice && (
                            <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '0.9rem', marginRight: '0.5rem' }}>
                                ₹{product.originalPrice}
                            </span>
                        )}
                        ₹{product.price}
                    </div>
                )}

                <button
                    style={buttonStyle}
                    onClick={handleAddToCart}
                    disabled={isComingSoon}
                >
                    {isComingSoon ? 'Coming Soon' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
