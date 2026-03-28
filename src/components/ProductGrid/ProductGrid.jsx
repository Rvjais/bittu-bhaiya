import React from 'react';
import './ProductGrid.css';

const products = [
  { name: 'Term Life\nInsurance', highlight: 'Upto 15% Discount', badge: 'Covers Covid-19', icon: '🛡️' },
  { name: 'Health\nInsurance', highlight: 'Upto 25% Discount', badge: 'Covers Covid-19', icon: '🏥' },
  { name: 'Investment\nPlans', highlight: 'In-Built Life Cover', badge: 'Save Tax', icon: '📈' },
  { name: 'Car\nInsurance', highlight: 'Lowest Price Guarantee', badge: 'Instant Policy', icon: '🚗' },
  { name: '2 Wheeler\nInsurance', highlight: 'Upto 85% Discount', badge: 'Instant Policy', icon: '🏍️' },
  { name: 'Family Health\nInsurance', highlight: 'Upto 25% Discount', badge: 'New', badgeType: 'new', icon: '👨‍👩‍👧‍👦' },
  { name: 'Travel\nInsurance', highlight: null, badge: 'Covers Covid-19', icon: '✈️' },
  { name: 'Term Insurance\n(Women)', highlight: 'Upto 20% Cheaper', badge: null, icon: '👩' },
  { name: 'Term Plans with\nReturn of Premium', highlight: null, badge: null, icon: '💰' },
  { name: 'Guaranteed Return\nPlans', highlight: null, badge: 'Save Tax', icon: '🏦' },
  { name: 'Child Savings\nPlans', highlight: 'Premium Waiver', badge: 'New', badgeType: 'new', icon: '👶' },
  { name: 'Retirement\nPlans', highlight: null, badge: 'New', badgeType: 'new', icon: '🏖️' },
];

function ProductGrid() {
  return (
    <section className="products">
      <div className="container">
        <div className="products__grid">
          {products.map((product, idx) => (
            <a key={idx} href="#" className="products__card">
              <div className="products__icon-wrap">
                <span className="products__icon">{product.icon}</span>
                {product.highlight && (
                  <span className="products__highlight">{product.highlight}</span>
                )}
              </div>
              <p className="products__name">{product.name}</p>
              {product.badge && (
                <span className={`products__badge ${product.badgeType === 'new' ? 'products__badge--new' : ''}`}>
                  {product.badge}
                </span>
              )}
            </a>
          ))}
        </div>
        <div className="products__actions">
          <a href="#" className="products__view-all">View all products</a>
        </div>
        <div className="products__mob-btns">
          <a href="#" className="products__mob-btn">Renew a Policy</a>
          <a href="#" className="products__mob-btn products__mob-btn--claim">File a Claim</a>
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;
