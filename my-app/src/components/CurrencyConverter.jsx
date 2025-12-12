import React, { useState } from 'react';
import './CurrencyConverter.css';

const CurrencyConverter = () => {
  const [usdAmount, setUsdAmount] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchApi = async (num) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
      const data = await response.json();
      
      const { rates } = data;
      const total = rates.INR * num;
      setResult(`$${num} = Rs${total.toFixed(2)}`);
    } catch (error) {
      console.log(error);
      setError('An error occurred while fetching exchange rate');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!usdAmount || parseFloat(usdAmount) < 0) {
      setError('Enter Valid Number');
      setUsdAmount('');
      return;
    }

    const num = parseFloat(usdAmount);
    fetchApi(num);
  };

  return (
    <div className="currency-converter">
      <div className="container">
        <h2>💰 USD to INR Converter 💰</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={usdAmount}
            onChange={(e) => setUsdAmount(e.target.value)}
            placeholder="Enter USD Amount"
            min="0"
            step="0.01"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="convert-btn"
          >
            {loading ? 'Converting...' : 'Convert'}
          </button>
        </form>
        
        {error && <div className="error-message">{error}</div>}
        
        {result && <h3 className="result">{result}</h3>}
      </div>
    </div>
  );
};

export default CurrencyConverter;

