import React from 'react';
import './WhyABBrothers.css';

const stats = [
  { icon: '👥', title: 'Over 9 million', description: 'customers trust us & have bought their insurance on AB Brothers' },
  { icon: '🏢', title: '51 insurers', description: 'partnered with us so that you can compare easily & transparently' },
  { icon: '💰', title: 'Great Price', description: 'for all kinds of insurance plans available online' },
  { icon: '📋', title: 'Claims', description: 'support built in with every policy for help, when you need it the most' },
];

function WhyABBrothers() {
  return (
    <section className="why-ab">
      <div className="container why-ab__inner">
        <div className="why-ab__text">
          <h2>
            What makes<br />
            <span>AB Brothers</span> one of<br />
            <span>India's favourite places</span><br />
            to <span>buy insurance</span>?
          </h2>
        </div>
        <div className="why-ab__stats">
          {stats.map((stat, idx) => (
            <div key={idx} className="why-ab__stat">
              <span className="why-ab__stat-icon">{stat.icon}</span>
              <div>
                <p className="why-ab__stat-title">{stat.title}</p>
                <p className="why-ab__stat-desc">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyABBrothers;
