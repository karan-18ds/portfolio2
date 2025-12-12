import React, { useState } from 'react';
import WeatherApp from './WeatherApp';
import CurrencyConverter from './CurrencyConverter';
import './DemoPage.css';

const DemoPage = () => {
  const [activeDemo, setActiveDemo] = useState('weather');

  return (
    <div className="demo-page">
      <div className="demo-header">
        <h1>L12 Apps Demo</h1>
        <div className="demo-tabs">
          <button 
            className={`demo-tab ${activeDemo === 'weather' ? 'active' : ''}`}
            onClick={() => setActiveDemo('weather')}
          >
            🌤️ Weather App
          </button>
          <button 
            className={`demo-tab ${activeDemo === 'converter' ? 'active' : ''}`}
            onClick={() => setActiveDemo('converter')}
          >
            💰 Currency Converter
          </button>
        </div>
      </div>
      
      <div className="demo-content">
        {activeDemo === 'weather' ? <WeatherApp /> : <CurrencyConverter />}
      </div>
      
      <div className="demo-footer">
        <p>Built with React • APIs: OpenWeather & Exchange Rate</p>
        <a href="/" className="back-home">← Back to Portfolio</a>
      </div>
    </div>
  );
};

export default DemoPage;



