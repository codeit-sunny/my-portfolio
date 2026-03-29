// Testimonials.jsx
import React from 'react';
import './Testimonial.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote:"Collaborating with Sunny Raj has been an exceptional experience. They consistently delivered a comprehensive full-stack solution ahead of schedule while maintaining clear and proactive communication throughout the project. Their ability to bridge both technical expertise and business understanding is truly rare and invaluable.",
      rating: 5,
      name: "Adarsh Shahni",
      title: "Data Analyst"
    },
    {
      id: 2,
      quote: "Sunny Raj demonstrated outstanding technical expertise and professionalism throughout the project. They not only delivered high-quality solutions on time but also offered valuable insights that aligned perfectly with our business goals. Working with them was a seamless and highly productive experience",
      rating: 5,
      name: "Manish Sinha",
      title: "MERN Developer"
    },
    {
      id: 3,
      quote: "Sunny Raj consistently exceeded expectations throughout the project. Their technical proficiency, combined with a clear understanding of business objectives, ensured timely delivery of high-quality solutions. Collaborating with them was smooth, efficient, and highly rewarding.",
      rating: 5,
      name: "Anku Kumar",
      title: "Founder of Ashoka Arts"
    }
  ];

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <section  id="testimonials" className="testimonials-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <h1 className="section-title">What People Say</h1> <br />
          <span className="section-badge">Client Feedback</span>
          <p className="section-subtitle">
            What Clients Will Say About Working with Me.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="testimonial-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="quote-mark">“</div>
              <p className="testimonial-quote">{testimonial.quote}</p>
              <div className="rating">
                <span className="stars">{renderStars(testimonial.rating)}</span>
              </div>
              <div className="client-info">
                <h4 className="client-name">{testimonial.name}</h4>
                <p className="client-title">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;