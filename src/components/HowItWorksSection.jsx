import React from 'react';
import diagramImage from '../assets/how_it_works_diagram.png'; // Make sure this file exists

const HowItWorksSection = () => {
    const sectionStyle = {
        padding: '4rem 0',
        backgroundColor: 'var(--color-bg-secondary)',
    };

    const stepsContainerStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '2rem',
        marginTop: '3rem',
    };

    const stepCardStyle = {
        flex: '1 1 300px',
        maxWidth: '350px',
        padding: '2rem',
        backgroundColor: 'var(--color-bg-main)',
        borderRadius: '16px',
        border: '1px solid var(--color-border)',
        textAlign: 'center',
        transition: 'transform 0.3s ease',
    };

    const stepNumberStyle = {
        display: 'inline-block',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: 'var(--color-primary)',
        color: 'white',
        fontSize: '1.25rem',
        fontWeight: 'bold',
        lineHeight: '40px',
        marginBottom: '1rem'
    };

    const stepTitleStyle = {
        fontSize: '1.25rem',
        fontWeight: '700',
        color: 'var(--color-primary-dark)',
        marginBottom: '0.5rem'
    };

    return (
        <section style={sectionStyle} id="how-it-works">
            <div className="container">
                <h2 className="section-title">How It Works</h2>

                {/* Diagram Image */}
                <div style={{ margin: '0 auto 3rem', maxWidth: '800px', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
                    <img src={diagramImage} alt="How It Works Diagram" style={{ width: '100%' }} />
                </div>

                <div style={stepsContainerStyle}>
                    <div style={stepCardStyle}>
                        <div style={stepNumberStyle}>1</div>
                        <h3 style={stepTitleStyle}>Add Waste</h3>
                        <p>Add daily kitchen waste into the top chamber of your Ecofy unit.</p>
                    </div>

                    <div style={stepCardStyle}>
                        <div style={stepNumberStyle}>2</div>
                        <h3 style={stepTitleStyle}>Press & Reduce</h3>
                        <p>Use the side lever to compress waste, significantly reducing volume and releasing excess liquid.</p>
                    </div>

                    <div style={stepCardStyle}>
                        <div style={stepNumberStyle}>3</div>
                        <h3 style={stepTitleStyle}>Stabilize & Drain</h3>
                        <p>Waste moves to a sealed chamber with microbial support to reduce odor. Drain liquid easily via the tap.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
