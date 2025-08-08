import React from 'react';
import iconBrowsing from '../assets/icons/icon-browsing.svg';
import iconDelivery from '../assets/icons/icon-delivery.svg';
import iconPayments from '../assets/icons/icon-payments.svg';
import './WhyVibeStrings.css';

const WhyVibeStrings: React.FC = () => {
  const features = [
    {
      icon: iconBrowsing,
      title: "SMOOTH BROWSING",
      desc: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit."
    },
    {
      icon: iconDelivery,
      title: "EASY DELIVERY",
      desc: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit."
    },
    {
      icon: iconPayments,
      title: "SWIFT PAYMENTS",
      desc: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit."
    }
  ];

  return (
    <section className="why-vibestrings-section">
      <div className="why-title">
        <span>Why try </span>
        <span style={{ color: '#FF5722' }}>VibeStrings?</span>
      </div>
      <div className="why-features">
        {features.map((feature) => (
          <div className="why-feature" key={feature.title}>
            <div className="why-icon-bg">
              <img src={feature.icon} alt={feature.title} className="why-icon" />
            </div>
            <div className="why-feature-title">{feature.title}</div>
            <div className="why-feature-desc">{feature.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyVibeStrings;
