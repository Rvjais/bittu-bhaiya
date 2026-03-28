import React from 'react';
import './Partners.css';

const partners = [
  'Aditya Birla Health Insurance',
  'Aditya Birla Life Insurance',
  'Ageas Federal Life Insurance',
  'Aviva Life Insurance',
  'Axis Max Life Insurance',
  'Bajaj Allianz Life Insurance',
  'Bajaj Allianz General Insurance',
  'Bandhan Life Insurance',
  'Bharti AXA Life Insurance',
  'Canara HSBC Life Insurance',
  'Care Health Insurance',
  'Chola MS Health Insurance',
  'Digit General Insurance',
  'Digit Life Insurance',
  'Edelweiss Life Insurance',
  'Future Generali Life Insurance',
  'Future Generali General Insurance',
  'HDFC ERGO',
  'HDFC Life Insurance',
  'ICICI Lombard',
  'ICICI Prudential Life Insurance',
  'IFFCO TOKIO',
  'IndiaFirst Life Insurance',
  'IndusInd General Insurance',
  'Kotak Life Insurance',
  'Liberty General Insurance',
  'LIC',
  'Magma HDI',
  'ManipalCigna Health Insurance',
  'National General Insurance',
  'Niva Bupa Health Insurance',
  'Oriental Insurance',
  'PNB MetLife Insurance',
  'Pramerica Life Insurance',
  'Raheja QBE',
  'Royal Sundaram',
  'SBI General Insurance',
  'SBI Life Insurance',
  'Shriram General Insurance',
  'Shriram Life Insurance',
  'Star Health Insurance',
  'Star Union Life Insurance',
  'Tata AIA Life Insurance',
  'Tata AIG General Insurance',
  'New India Insurance',
  'United India Insurance',
  'Universal Sompo',
  'ZUNO Health Insurance',
  'Zurich Kotak Health Insurance',
];

function Partners() {
  return (
    <section className="partners">
      <div className="container">
        <h2 className="partners__heading">Our Partners</h2>
        <p className="partners__subtext">Leading insurers for your financial freedom</p>
        <div className="partners__grid">
          {partners.map((partner, idx) => (
            <div key={idx} className="partners__logo" title={partner}>
              <span className="partners__logo-text">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Partners;
