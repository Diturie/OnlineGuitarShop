import React, { useContext } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';
import './HeroPage.css';
import heroImageSvg from '../assets/images/hero-image.svg';
import butterflyIcon from '../assets/logos/butterfly-icon.svg';

// Main hero section component with brand introduction and call-to-action
const HeroPage: React.FC = () => {
  const { t, language } = useContext(LanguageContext);

  const highlightWord = (text: string) => {
    const targets: Record<string, string> = { en: 'Guitars', mk: 'гитари', al: 'kitarat' };
    const target = targets[language as 'en' | 'mk' | 'al'];
    if (!target) return text;
    const regex = new RegExp(`(${target})`, 'i');
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      part.toLowerCase() === target.toLowerCase()
        ? <span key={idx} className="highlight">{part}</span>
        : part
    );
  };

  return (
    <section className="hero-section">
      {/* Background hero image positioned on the right side */}
      <div style={{
        // position: 'absolute',
        // top: 0,
        // right: 0,
        // width: '100vw',
        // height: '100%',
        // overflow: 'visible',
        // zIndex: 0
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
      
      {/* Header bar with logo and brand name */}
      <div className="hero-header-bar" style={{ position: 'relative', zIndex: 2 }}>
        <img src={butterflyIcon} alt="VibeStrings Logo" className="hero-header-logo" />
        <span className="hero-header-title">VibeStrings</span>
      </div>
      
      {/* Main hero content with title and subtitle */}
      <div className="hero-content" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-text">
          <h1>{highlightWord(t('heroTitle'))}</h1>
          <p className="hero-subtext">{t('heroSubtitle')}</p>
        </div>
      </div>
    </section>
  );

};

export default HeroPage;
