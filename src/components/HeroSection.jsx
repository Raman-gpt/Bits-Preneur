import React from 'react';

const HeroSection = () => {
    const heroStyle = {
        textAlign: 'center',
        padding: '6rem 1.5rem',
        background: 'linear-gradient(135deg, var(--color-accent-light) 0%, var(--color-bg-main) 100%)',
        borderRadius: '0 0 50px 50px',
        marginBottom: '3rem'
    };

    const titleStyle = {
        fontSize: '3rem',
        fontWeight: '800',
        color: 'var(--color-primary-dark)',
        marginBottom: '1rem',
        lineHeight: '1.2'
    };

    const subtitleStyle = {
        fontSize: '1.5rem',
        color: 'var(--color-primary)',
        fontWeight: '600',
        marginBottom: '2rem',
        fontStyle: 'italic'
    };

    const textStyle = {
        maxWidth: '700px',
        margin: '0 auto 2.5rem',
        color: 'var(--color-text-muted)',
        fontSize: '1.1rem'
    };

    return (
        <section style={heroStyle}>
            <div className="container">
                <h1 style={titleStyle}>Ecofy</h1>
                <h2 style={subtitleStyle}>"Don't just dump it, Press it!"</h2>
                <div style={textStyle}>
                    <p>
                        Embrace the <strong>Go-Green</strong> lifestyle with Ecofy.
                        Our innovative innovative waste management solution helps you reduce your carbon footprint
                        right from your kitchen. Turn daily waste into a resource for a greener planet.
                    </p>
                </div>
                <a href="#marketplace" className="btn" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Shop Now</a>
            </div>
        </section>
    );
};

export default HeroSection;
