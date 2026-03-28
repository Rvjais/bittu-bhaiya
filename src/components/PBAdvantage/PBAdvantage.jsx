import React from 'react';
import './PBAdvantage.css';

const advantages = [
  { icon: '💎', title: 'One of the best Prices', text: 'Guaranteed' },
  { icon: '⚖️', title: 'Unbiased Advice', text: 'Keeping customers first' },
  { icon: '✅', title: '100% Reliable', text: 'Regulated by IRDAI' },
  { icon: '🤝', title: 'Claims Support', text: 'Made stress-free' },
  { icon: '😊', title: 'Happy to Help', text: 'Every day of the week' },
];

function PBAdvantage() {
  return (
    <section className="pb-advantage">
      <div className="container">
        <h2 className="pb-advantage__heading">
          AB Brothers Advantage
        </h2>
        <p className="pb-advantage__subtext">
          When you buy insurance from us, you get more than just financial safety.
          You also get: our promise of simplifying complex insurance terms and conditions,
          quick stress-free claims, instant quotes from top insurers and being present for you
          in the toughest of times.
        </p>
        <div className="pb-advantage__list">
          {advantages.map((item, idx) => (
            <div key={idx} className="pb-advantage__item">
              <span className="pb-advantage__icon">{item.icon}</span>
              <div>
                <p className="pb-advantage__title">{item.title}</p>
                <p className="pb-advantage__text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PBAdvantage;
