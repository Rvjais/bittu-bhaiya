import React from 'react';
import './PopularCalculators.css';

const calculatorGroups = [
  {
    title: 'Investment',
    colorClass: 'calc--investment',
    items: [
      { name: 'SIP Calculator', href: '#' },
      { name: 'Income Tax Calculator', href: '#' },
      { name: 'ULIP Calculator', href: '#' },
      { name: 'NPS Calculator', href: '#' },
    ],
  },
  {
    title: 'Health & Wellness',
    colorClass: 'calc--health',
    items: [
      { name: 'BMI Calculator', href: '#' },
      { name: 'Ideal Weight Calculator', href: '#' },
      { name: 'Calorie Calculator', href: '#' },
      { name: 'Body Fat Calculator', href: '#' },
    ],
  },
  {
    title: 'Term Insurance',
    colorClass: 'calc--term',
    items: [
      { name: 'Life Insurance Calculator', href: '#' },
      { name: 'Term Insurance Calculator', href: '#' },
      { name: 'Human Life Value Calculator', href: '#' },
      { name: 'NRI Term Insurance Calculator', href: '#' },
    ],
  },
  {
    title: 'Policy Premium',
    colorClass: 'calc--premium',
    items: [
      { name: 'Health Insurance Premium Calculator', href: '#' },
      { name: 'Car Insurance Calculator', href: '#' },
      { name: 'Bike Insurance Calculator', href: '#' },
      { name: 'Travel Insurance Calculator', href: '#' },
    ],
  },
];

function PopularCalculators() {
  return (
    <section className="calculators">
      <div className="container">
        <h2 className="calculators__heading">Popular calculators</h2>
        <p className="calculators__subtext">
          Discover our user-friendly calculators tailored to help you make informed financial decisions.
        </p>
        <div className="calculators__grid">
          {calculatorGroups.map((group, idx) => (
            <div key={idx} className={`calculators__card ${group.colorClass}`}>
              <h3 className="calculators__card-title">
                {group.title} <span>calculators</span>
              </h3>
              <ul className="calculators__list">
                {group.items.map((item, iIdx) => (
                  <li key={iIdx}>
                    <a href={item.href}>{item.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="calculators__view-links">
          <a href="#">View all health calculators ›</a>
          <a href="#">View all financial calculators ›</a>
        </div>
      </div>
    </section>
  );
}

export default PopularCalculators;
