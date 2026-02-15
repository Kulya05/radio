import React, { useEffect, useState } from 'react';
import RadioPlayer from './RadioPlayer';
import PrivacyPopup from './PrivacyPopup';
import './App.css';

function App() {
    const [location, setLocation] = useState(null);
    const [browserInfo, setBrowserInfo] = useState(null);

    useEffect(() => {
       
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => setLocation(pos.coords),
                (err) => console.warn("Geolokacja odmówiona, błąd")
            );
        }

        
        setBrowserInfo({
            appName: navigator.appName,
            userAgent: navigator.userAgent,
            platform: navigator.platform,
        });
    }, []);

    return (
        <div className="app">
            <header className="header">
                <h1>Radio Internetowe</h1>
            </header>

            <main className="main-content">
                <RadioPlayer />

                
                {location && (
                    <div className="info-box">
                        <h3>Twoja lokalizacja:</h3>
                        <p>Latitude: {location.latitude}</p>
                        <p>Longitude: {location.longitude}</p>
                    </div>
                )}

                
                {browserInfo && (
                    <div className="info-box">
                        <h3>Info o systemie:</h3>
                        <p>Przeglądarka: {browserInfo.appName}</p>
                        <p>System: {browserInfo.platform}</p>
                        <p style={{fontSize: '10px'}}>UA: {browserInfo.userAgent}</p>
                    </div>
                )}
            </main>

            <footer className="footer">
                <p>&copy; 2026 Radio Internetowe. Wszelkie prawa zastrzeżone.</p>
            </footer>

            <PrivacyPopup />
        </div>
    );
}

export default App;