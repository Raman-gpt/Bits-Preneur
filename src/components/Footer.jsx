import React from 'react';

const Footer = () => {
    return (
        <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--color-border)' }}>
            <div className="container">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'center' }}>
                    <div>
                        <div style={{ fontWeight: '700', fontSize: '1.5rem', marginBottom: '1rem' }}>Ecofy</div>
                        <p style={{ color: 'var(--color-text-muted)', maxWidth: '500px', margin: '0 auto' }}>
                            Redefining kitchen waste management for urban homes. Simple, effective, and sustainable.
                        </p>
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                        <p style={{ marginBottom: '0.5rem' }}>© {new Date().getFullYear()} Ecofy. All rights reserved.</p>
                        <p style={{ opacity: 0.7 }}>
                            Note: Ecofy is currently in pilot and early deployment stage. Performance metrics are being refined through real-world testing.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
