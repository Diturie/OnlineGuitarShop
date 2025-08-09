import React, { useContext } from 'react';
import { LanguageContext } from '../i18n/LanguageContext';
import googlePlay from '../assets/badges/google-play.png';
import appStore from '../assets/badges/app-store.png';
import feedLeft from '../assets/images/feed-left.png';
import feedRight from '../assets/images/feed-right.png';
import ellipseBg from '../assets/images/Ellipse 6.png';
import './BrowseBuySection.css';

// Component promoting mobile app download with visual mockups
const BrowseBuySection: React.FC = () => {
  const { t, language } = useContext(LanguageContext);

  const highlightFav = (text: string) => {
    const targets: Record<string, string> = {
      en: 'favourite guitars',
      mk: 'омилени гитари',
      al: 'kitarat tuaja të preferuara',
    };
    const target = targets[language as 'en' | 'mk' | 'al'];
    if (!target) return text;
    const regex = new RegExp(`(${target})`, 'i');
    return text.split(regex).map((part, idx) =>
      part.toLowerCase() === target.toLowerCase()
        ? <span key={idx} className="highlight">{part}</span>
        : part
    );
  };

  const buildLines = () => {
    if (language === 'en') {
      return {
        l1: 'Browse and buy your',
        l2: 'favourite guitars',
        l3: 'VibeStrings',
      };
    } else if (language === 'mk') {
      return {
        l1: 'Прегледајте и купете ги вашите',
        l2: 'омилени гитари',
        l3: 'VibeStrings',
      };
    } else {
      return {
        l1: 'Shfletoni dhe blini kitarat tuaja',
        l2: 'të preferuara',
        l3: 'VibeStrings',
      };
    }
  };

  const { l1, l2, l3 } = buildLines();

  return (
 <section className="browse-buy-section">
  <div className="browse-buy-content">
    {/* Left side: App promotion text and download badges */}
    <div className="browse-buy-text">
      <h2 className="browse-buy-title-custom">
        <span>{l1}</span>
        <span className="shifted-1">{highlightFav(l2)}</span>
        <span className="shifted-2">{l3}</span>
      </h2>
      {/* App store download badges */}
      <div className="browse-buy-badges">
        <img src={googlePlay} alt="Google Play" className="store-badge" />
        <img src={appStore} alt="App Store" className="store-badge" />
      </div>
    </div>
    
    {/* Right side: Phone mockups with app screenshots */}
    <div className="browse-buy-phones-ellipse-wrapper">
      {/* Background decorative element */}
      <img src={ellipseBg} alt="Decorative Ellipse" className="ellipse-bg-img" />
      {/* Phone mockups showing app interface */}
      <img src={feedLeft} alt="App Feed Left" className="phone-mockup left" />
      <img src={feedRight} alt="App Feed Right" className="phone-mockup right" />
    </div>
  </div>
</section>
  );
};

export default BrowseBuySection;
