import React from 'react';
import ProductCard from './ProductCard';
// Importing images we found in src/assets
import ecoPressImage from '../assets/product_cutaway.png';
import boosterSachetImage from '../assets/sachet.png';

const Marketplace = ({ onViewDetails }) => {
    const products = [
        {
            id: 1,
            name: 'The Eco-Press',
            description: 'Revolutionary waste compression for your home.',
            price: 3499,
            originalPrice: 5499,
            image: ecoPressImage,
            status: 'available'
        },
        {
            id: 2,
            name: 'Booster Sachet (Single)',
            description: 'Single usage pack. Use once a month.',
            price: 220,
            image: boosterSachetImage,
            status: 'available'
        },
        {
            id: 22,
            name: 'Booster Sachet (Pack of 6)',
            description: '6-month supply. Best value.',
            price: 1199,
            originalPrice: 1320, // 220 * 6
            image: boosterSachetImage,
            status: 'available'
        },
        {
            id: 3,
            name: 'Smart Bin Sensor',
            description: 'IoT enabled overflow detection.',
            price: 0,
            image: null,
            status: 'coming_soon'
        }
    ];

    const containerStyle = {
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '2rem',
    };

    const headerStyle = {
        marginBottom: '2rem',
        textAlign: 'center',
    };

    return (
        <section style={containerStyle}>
            <div style={headerStyle}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-text-main)' }}>Our Products</h2>
                <p style={{ color: 'var(--color-text-muted)' }}>Sustainable solutions for a greener tomorrow.</p>
            </div>

            <div style={gridStyle}>
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onCardClick={onViewDetails}
                    />
                ))}
            </div>
        </section>
    );
};

export default Marketplace;
