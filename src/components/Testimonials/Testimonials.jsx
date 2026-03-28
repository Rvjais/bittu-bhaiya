import React, { useState } from 'react';
import './Testimonials.css';

const testimonials = [
  { name: 'Urvashi Solanki', text: 'I did not even need help from an agent! This is very good!' },
  { name: 'Bhaaskar Lokhande', text: 'Thanks for correction done in time and really Appreciated....!! GOOD TO HAVE AB BROTHERS..!!' },
  { name: 'Shraddha Sharma', text: 'Very simple to use, friendly website' },
  { name: 'Rashmi Sirsath', text: "I would like to thank AB Brothers because of which I could get a good policy." },
  { name: 'Ananth Narayan', text: "Thank you for facilitating and following up on the policy. It's been a very pleasurable experience with you folks at AB Brothers." },
  { name: 'Neha Jain', text: 'You are doing a great job. Proud to be a customer of AB Brothers.' },
  { name: 'Prabhat Yadav', text: 'Thanking you very much for your support for getting our policy quickly, I would appreciate your work.' },
  { name: 'Sonia Khanna', text: 'Got good deal without agent calling or speaking to anyone!!' },
  { name: 'Parag Lele', text: 'The services provided by AB Brothers are extremely helpful in making the right choice. Overall I had a good experience.' },
];

function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);

  const visibleTestimonials = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="testimonials__heading">
          What Our Customers<br />Are Saying
        </h2>
        <div className="testimonials__grid">
          {visibleTestimonials.map((t, idx) => (
            <div key={idx} className="testimonials__card">
              <div className="testimonials__avatar">
                {t.name.charAt(0)}
              </div>
              <p className="testimonials__name">{t.name}</p>
              <p className="testimonials__text">"{t.text}"</p>
            </div>
          ))}
        </div>
        <div className="testimonials__dots">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              className={`testimonials__dot ${idx === page ? 'active' : ''}`}
              onClick={() => setPage(idx)}
              aria-label={`Page ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
