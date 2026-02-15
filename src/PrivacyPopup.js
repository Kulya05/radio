import React, { useState, useEffect } from 'react';

const PrivacyPopup = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'true');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="privacy-popup" style={popupStyle}>
            <div style={contentStyle}>
                <h3>Polityka prywatności</h3>
                <p>Używamy plików cookie i zbieramy dane geolokalizacyjne, żeby ulepszyć działanie serwisu.</p>
                <button onClick={handleAccept} style={buttonStyle}>Rozumiem</button>
            </div>
        </div>
    );
};

const popupStyle = {
    position: 'fixed',
    bottom: '0',
    left: '0',
    width: '100%',
    backgroundColor: '#333',
    color: 'white',
    padding: '20px',
    textAlign: 'center',
    zIndex: 1000,
    borderTop: '2px solid #4CAF50'
};

const contentStyle = {
    maxWidth: '800px',
    margin: '0 auto'
};

const buttonStyle = {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    marginLeft: '20px',
    fontSize: '16px'
};

export default PrivacyPopup;