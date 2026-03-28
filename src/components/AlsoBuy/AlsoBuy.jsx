import React from 'react';
import './AlsoBuy.css';

const alsoBuyItems = [
  { category: 'Investment', categoryClass: 'term', name: 'LIC Plans' },
  { category: 'Term Life', categoryClass: 'term', name: 'Return of Premium' },
  { category: 'Term Life', categoryClass: 'term', name: 'Life Insurance for Housewives' },
  { category: 'Health Insurance', categoryClass: 'health', name: 'Day 1 Coverage' },
  { category: 'Health Insurance', categoryClass: 'health', name: '1 Cr Health Insurance' },
  { category: 'Health Insurance', categoryClass: 'health', name: 'Personal Accident' },
  { category: 'Motor Insurance', categoryClass: 'motor', name: 'Commercial Vehicles' },
  { category: 'Business Insurance', categoryClass: 'business', name: 'Marine Insurance' },
  { category: 'Business Insurance', categoryClass: 'business', name: 'Professional Indemnity for Doctors' },
  { category: 'Business Insurance', categoryClass: 'business', name: "Directors & Officers Liability" },
  { category: 'Others', categoryClass: 'others', name: 'Pet Insurance' },
  { category: 'Others', categoryClass: 'others', name: 'Personal Cyber Insurance' },
];

function AlsoBuy() {
  return (
    <section className="also-buy">
      <div className="container">
        <p className="also-buy__title">ALSO BUY</p>
        <div className="also-buy__links">
          {alsoBuyItems.map((item, idx) => (
            <a key={idx} href="#" className="also-buy__link">
              <span className={`also-buy__category also-buy__category--${item.categoryClass}`}>
                {item.category}
              </span>
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AlsoBuy;
