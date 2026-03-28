import React from 'react';
import './HelpSection.css';

function HelpSection() {
  return (
    <section className="help-section">
      <div className="container help-section__inner">
        <div className="help-section__left">
          <h2>
            Have a question?<br />
            Here to help.
          </h2>
        </div>
        <div className="help-section__image">
          <span className="help-section__image-icon">🤝</span>
        </div>
        <div className="help-section__right">
          <p className="help-section__desc">
            Our friendly customer support team is your extended family. Speak your heart out.
            They listen with undivided attention to resolve your concerns. Give us a call,
            request a callback or drop us an email, we're here to help.
          </p>
          <div className="help-section__contacts">
            <a href="mailto:care@abbrothers.com" className="help-section__contact">
              <span className="help-section__contact-icon">✉️</span>
              <div>
                <span className="help-section__contact-label">General Enquiries</span>
                <span className="help-section__contact-value">care@abbrothers.com</span>
              </div>
            </a>
            <a href="tel:+918728803063" className="help-section__contact">
              <span className="help-section__contact-icon">📞</span>
              <div>
                <span className="help-section__contact-label">Customer Sales Enquiries</span>
                <span className="help-section__contact-value">+91 87288 03063</span>
              </div>
            </a>
            <a href="tel:+919217843974" className="help-section__contact">
              <span className="help-section__contact-icon">📞</span>
              <div>
                <span className="help-section__contact-label">Existing Policy Support</span>
                <span className="help-section__contact-value">+91 92178 43974</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HelpSection;
