import React, { useState, useEffect } from 'react';
import './Hero.css';

const banners = [
  {
    icon: '🏥',
    title: 'Health Insurance',
    subtitle: 'Upto 25% Discount',
    desc: 'Cashless treatment at 10,000+ hospitals. Cover starting at just ₹500/month',
    gradient: 'linear-gradient(135deg, #0e4d45, #1e7a84)',
    tag: 'Covers Covid-19',
  },
  {
    icon: '👨‍👩‍👧‍👦',
    title: 'Term Life Insurance',
    subtitle: '₹1 Crore cover at ₹30/day',
    desc: 'Secure your family\'s future. Tax benefits under Section 80C',
    gradient: 'linear-gradient(135deg, #1a4d5c, #2a8c96)',
    tag: 'Upto 15% Off',
  },
  {
    icon: '🚗',
    title: 'Car Insurance',
    subtitle: 'Lowest Price Guarantee',
    desc: 'Instant policy in 2 minutes. Cashless repairs at 5,000+ garages across India',
    gradient: 'linear-gradient(135deg, #1a3a5c, #2a7a9c)',
    tag: 'Instant Policy',
  },
  {
    icon: '🏖️',
    title: 'Retirement Plans',
    subtitle: 'Pension for Life starting ₹1,000/month',
    desc: 'Retire stress-free with guaranteed monthly income. Tax benefits under 80CCC',
    gradient: 'linear-gradient(135deg, #134e5e, #2a8c7a)',
    tag: 'Save Tax',
  },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>
            Khud ko kare <span className="hero__highlight">Insured</span><br />
            <span className="hero__brand">AB Brothers</span> ke sang
          </h1>
          <p className="hero__slogan">Let's find you the Best Insurance</p>
          <div className="hero__usp">
            <div className="hero__usp-item">
              <span className="hero__usp-icon">✓</span>
              <span>51 insurers offering<br /> lowest prices</span>
            </div>
            <div className="hero__usp-item">
              <span className="hero__usp-icon">✓</span>
              <span>Quick, easy &amp;<br /> hassle free</span>
            </div>
          </div>
        </div>
        <div className="hero__carousel">
          <div
            className="hero__slides"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {banners.map((banner, idx) => (
              <div
                key={idx}
                className="hero__banner"
                style={{ background: banner.gradient }}
              >
                <span className="hero__banner-tag">{banner.tag}</span>
                <span className="hero__banner-icon">{banner.icon}</span>
                <h3 className="hero__banner-title">{banner.title}</h3>
                <p className="hero__banner-subtitle">{banner.subtitle}</p>
                <p className="hero__banner-desc">{banner.desc}</p>
                <button className="hero__banner-cta">View Plans →</button>
              </div>
            ))}
          </div>
          <div className="hero__dots">
            {banners.map((_, idx) => (
              <button
                key={idx}
                className={`hero__dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
