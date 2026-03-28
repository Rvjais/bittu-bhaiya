import React, { useState, useEffect } from 'react';
import './FeatureBanner.css';

const features = [
  {
    title: 'Investment Plans',
    description: 'Invest ₹10K and Get',
    highlight: '₹1 Crore',
    suffix: 'return*',
    bgClass: 'feature--investment',
  },
  {
    title: 'Home Insurance',
    description: '₹50 Lakh Cover for Your',
    highlight: '',
    suffix: 'Home Insurance starting at Just ₹80/month*',
    bgClass: 'feature--home',
  },
  {
    title: 'Ask AB Brothers',
    description: 'Got a',
    highlight: 'question about insurance?',
    suffix: 'Write to us',
    bgClass: 'feature--askab',
  },
  {
    title: 'SIP Calculator',
    description: 'Calculate your',
    highlight: 'SIP returns',
    suffix: 'easily',
    bgClass: 'feature--sip',
  },
];

function FeatureBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % features.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="feature-banner">
      <div className="container">
        <div className="feature-banner__track">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`feature-banner__card ${feature.bgClass} ${idx === current ? 'active' : ''}`}
              onClick={() => setCurrent(idx)}
            >
              <div className="feature-banner__content">
                <p className="feature-banner__title">{feature.title}</p>
                <p className="feature-banner__desc">
                  {feature.description}{' '}
                  {feature.highlight && <span className="feature-banner__hl">{feature.highlight}</span>}{' '}
                  {feature.suffix}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="feature-banner__dots">
          {features.map((_, idx) => (
            <button
              key={idx}
              className={`feature-banner__dot ${idx === current ? 'active' : ''}`}
              onClick={() => setCurrent(idx)}
              aria-label={`Feature ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureBanner;
