import React, { useState } from 'react';
import './WeatherApp.css';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please Enter The City');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6ed570ac911dad2a255e2965a53ced74&units=metric`
      );

      if (response.ok) {
        const data = await response.json();
        setWeather(data);
      } else {
        setError('City Not Found');
        setCity('');
      }
    } catch (error) {
      console.log(error);
      setError('An error occurred while fetching weather data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather();
  };

  const displayWeather = (data) => {
    const { main, sys, name, weather: weatherData, wind } = data;
    
    return (
      <div className="weather-display">
        <h2>Weather in {name}, {sys.country}</h2>
        <p>Temperature: {main.temp}°C</p>
        <p>Weather: {weatherData[0].description}</p>
        <p>Humidity: {main.humidity}%</p>
        <p>Wind Speed: {wind.speed} m/s</p>
        <img 
          src={`https://openweathermap.org/img/wn/${weatherData[0].icon}.png`} 
          className="weather-icon" 
          alt="Weather Icon" 
        />
      </div>
    );
  };

  return (
    <div className="weather-app">
      <div className="container">
        <h1>Weather App</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className={error ? 'error-input' : ''}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="get-weather-btn"
          >
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </form>
        
        {error && <div className="error-message">{error}</div>}
        
        {weather && displayWeather(weather)}
      </div>
    </div>
  );
};

export default WeatherApp;

