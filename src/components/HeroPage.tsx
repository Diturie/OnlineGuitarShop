import React, { useContext } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';
import './HeroPage.css';
import heroImageSvg from '../assets/images/hero-image.svg';
import butterflyIcon from '../assets/logos/butterfly-icon.svg';

const HeroPage: React.FC = () => {
  const { t } = useContext(LanguageContext);

  return (
    <section className="hero-section">
      {/* Full-width hero image at the right */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '100vw',
        height: '100%',
        overflow: 'visible',
        zIndex: 0
      }}>
        <img 
          src={heroImageSvg} 
          alt="Guitar" 
          style={{
            position: 'absolute',
            top: -20,
            right: 0,
            height: '100%',
            width: '45%',
            objectFit: 'cover',
            borderRadius: '30px 0 0 30px',
            zIndex: 1
          }}
        />
      </div>
      
      <div className="hero-header-bar" style={{ position: 'relative', zIndex: 2 }}>
        <img src={butterflyIcon} alt="VibeStrings Logo" className="hero-header-logo" />
        <span className="hero-header-title">VibeStrings</span>
      </div>
      <div className="hero-content" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-text">
          <h1>Browse top quality <span className="highlight"><br />Guitars</span> online</h1>
          <p className="hero-subtext">Explore 50k+ latest collections of branded guitars online with VibeStrings.</p>
        </div>
      </div>
    </section>
  );

};

export default HeroPage;
