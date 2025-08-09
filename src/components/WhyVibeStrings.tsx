import React, { useContext } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';
import iconBrowsing from '../assets/icons/icon-browsing.svg';
import iconDelivery from '../assets/icons/icon-delivery.svg';
import iconPayments from '../assets/icons/icon-payments.svg';
import './WhyVibeStrings.css';

// Component showcasing the key features and benefits of VibeStrings
const WhyVibeStrings: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const renderTitle = (text: string): React.ReactNode => {
    // Separate trailing question mark(s), if present
    const qmMatch = text.match(/^(.*?)(\?+)\s*$/);
    const main = qmMatch ? qmMatch[1] : text;
    const qms = qmMatch ? qmMatch[2] : '';

    // Highlight the brand word "VibeStrings" regardless of case
    const nodes = main.split(/(VibeStrings)/i).map((part, idx) =>
      part.toLowerCase() === 'vibestrings'
        ? <span key={`vb-${idx}`} style={{ color: '#ff6a00' }}>{part}</span>
        : part
    );

    // Append orange question mark(s) if they were present
    return qms
      ? (<>{nodes}<span style={{ color: '#ff6a00' }}>{qms}</span></>)
      : nodes;
  };
  
  // Array of features with icons, titles, and descriptions
  const features = [
    {
      icon: iconBrowsing,
      title: t('smoothBrowsing'),
      desc: t('smoothBrowsingDesc')
    },
    {
      icon: iconDelivery,
      title: t('easyDelivery'),
      desc: t('easyDeliveryDesc')
    },
    {
      icon: iconPayments,
      title: t('swiftPayments'),
      desc: t('swiftPaymentsDesc')
    }
  ];

  return (
    <section className="why-vibestrings-section">
      {/* Section title */}
      <div className="why-title">
        <span>{renderTitle(t('whyTitle'))}</span>
      </div>
      
      {/* Features grid displaying key benefits */}
      <div className="why-features">
        {features.map((feature) => (
          <div className="why-feature" key={feature.title}>
            {/* Feature icon with background */}
            <div className="why-icon-bg">
              <img src={feature.icon} alt={feature.title} className="why-icon" />
            </div>
            {/* Feature title and description */}
            <div className="why-feature-title">{feature.title}</div>
            <div className="why-feature-desc">{feature.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyVibeStrings;
