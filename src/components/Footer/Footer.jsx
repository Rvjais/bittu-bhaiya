import React from 'react';
import './Footer.css';

const footerSections = [
  {
    title: 'General Insurance',
    links: ['Car Insurance', 'Bike Insurance', 'Motor Insurance', 'Third Party Car Insurance', 'Third Party Bike Insurance', 'Travel Insurance', 'Commercial Vehicle Insurance'],
  },
  {
    title: 'Life Insurance',
    links: ['Life Insurance', 'Life Insurance Calculator', 'Life Insurance Companies', 'Life Insurance for Parents', 'Whole Life Insurance', 'Life Insurance for NRI'],
  },
  {
    title: 'Term Insurance',
    links: ['Term Insurance', 'Best Term Insurance Plan', 'Term Insurance for NRI', '1 Crore Term Insurance', 'Term Insurance for HNI', 'Term Insurance with Return of Premium', 'Term Insurance for Women'],
  },
  {
    title: 'Health Insurance',
    links: ['Health Insurance', 'Family Health Insurance', 'Senior Citizen Health Insurance', 'Health Insurance for Parents', 'Best Health Insurance Plans', 'Maternity Insurance', 'Mediclaim Policy'],
  },
  {
    title: 'Investment',
    links: ['Investment Plans', 'Child Plans', 'Pension Plans', 'ULIPs', 'Best SIP Plans', 'Money Back Policy', 'Endowment Policy', 'Guaranteed Return Plans', 'LIC', 'Tax Saving Plans'],
  },
];

const companyLinks = ['About Us', 'Sitemap', 'Careers', 'Legal & Admin policies', 'ISNP', 'Contact us', 'Verify your advisor', 'Investor Relations'];
const resourceLinks = ['Articles', 'Customer reviews', 'Insurance companies', 'Newsroom', 'Awards'];

const socialLinks = [
  { name: 'Facebook', icon: 'f', href: '#' },
  { name: 'Twitter', icon: '𝕏', href: '#' },
  { name: 'LinkedIn', icon: 'in', href: '#' },
  { name: 'YouTube', icon: '▶', href: '#' },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__insurance">
            <h3 className="footer__section-title">Insurance</h3>
            <div className="footer__columns">
              {footerSections.map((section, idx) => (
                <div key={idx} className="footer__col">
                  <h4 className="footer__col-title">{section.title}</h4>
                  <ul>
                    {section.links.map((link, lIdx) => (
                      <li key={lIdx}><a href="#">{link}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="footer__side">
            <div className="footer__resources">
              <h4 className="footer__col-title">Resources</h4>
              <ul>
                {resourceLinks.map((link, idx) => (
                  <li key={idx}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer__company">
              <h4 className="footer__col-title">Company</h4>
              <ul>
                {companyLinks.map((link, idx) => (
                  <li key={idx}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__payment">
            <h4>Payment Methods</h4>
            <div className="footer__payment-icons">
              {['Amex', 'Visa', 'Paytm', 'RuPay', 'Net Banking', 'Mastercard'].map((m, i) => (
                <span key={i} className="footer__payment-badge">{m}</span>
              ))}
            </div>
          </div>
          <div className="footer__social">
            <h4>Follow us on</h4>
            <div className="footer__social-icons">
              {socialLinks.map((s, idx) => (
                <a key={idx} href={s.href} target="_blank" rel="noopener noreferrer" className="footer__social-btn" title={s.name}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__disclaimer">
          <p>AB Brothers Insurance Brokers Private Limited | Registered Office - Gurugram, Haryana</p>
          <p>AB Brothers is registered as a Composite Broker | Regulated by IRDAI</p>
          <p className="footer__warning">BEWARE OF SPURIOUS PHONE CALLS AND FICTITIOUS / FRAUDULENT OFFERS</p>
          <p className="footer__copyright">&copy; Copyright 2008-2026 AB Brothers. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
