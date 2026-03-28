import React from 'react';
import './GroupBrands.css';

const brands = [
  { name: 'AB Fintech', href: '#' },
  { name: 'AB Brothers UAE', href: '#' },
  { name: 'AB Finance', href: '#' },
  { name: 'AB Partners', href: '#' },
  { name: 'AB for Business', href: '#' },
  { name: 'AB Pension', href: '#' },
  { name: 'AB Health', href: '#' },
  { name: 'AB Motors', href: '#' },
];

function GroupBrands() {
  return (
    <section className="group-brands">
      <div className="container">
        <h2 className="group-brands__heading">Group Brands</h2>
        <div className="group-brands__grid">
          {brands.map((brand, idx) => (
            <a
              key={idx}
              href={brand.href}
              className="group-brands__item"
            >
              {brand.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GroupBrands;
