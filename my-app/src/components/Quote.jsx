import React from 'react';
import './Quote.css';

const Quote = () => {
  return (
    <div className="quote-section">
      <div className="quote-container">
        <div className="quote-mark opening">"</div>
        <div className="quote-box">
          <div className="quote-text">
            Build with passion, Deploy with pride.
          </div>
          <div className="attribution-box">
            <div className="quote-mark closing">"</div>
            <div className="attribution-text">- Karan Mahapadi</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;

