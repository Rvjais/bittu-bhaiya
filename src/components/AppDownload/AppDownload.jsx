import React from 'react';
import './AppDownload.css';

const appFeatures = [
  'Compare different insurance policies',
  'Buy, store and share all your policies online',
  'Track your policy status on the go',
  'Download your policy with a single tap',
];

function AppDownload() {
  return (
    <section className="app-download">
      <div className="container app-download__inner">
        <div className="app-download__content">
          <h2 className="app-download__heading">
            Get the <span>AB Brothers app</span>
          </h2>
          <p className="app-download__subtitle">
            Get control of all your insurance needs anywhere, anytime
          </p>
          <ul className="app-download__features">
            {appFeatures.map((feature, idx) => (
              <li key={idx}>
                <span className="app-download__check">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <p className="app-download__label">Download our app from</p>
          <div className="app-download__stores">
            <a href="#" className="app-download__store-badge">
              Google Play
            </a>
            <a href="#" className="app-download__store-badge">
              App Store
            </a>
          </div>
        </div>
        <div className="app-download__phone">
          <span className="app-download__phone-icon">📱</span>
        </div>
      </div>
    </section>
  );
}

export default AppDownload;
