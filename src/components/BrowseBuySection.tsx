import React from 'react';
import googlePlay from '../assets/badges/google-play.png';
import appStore from '../assets/badges/app-store.png';
import feedLeft from '../assets/images/feed-left.png';
import feedRight from '../assets/images/feed-right.png';
import ellipseBg from '../assets/images/Ellipse 6.png';
import './BrowseBuySection.css';

const BrowseBuySection: React.FC = () => {

  return (
 <section className="browse-buy-section">
  <div className="browse-buy-content">
    <div className="browse-buy-text">
      <h2 className="browse-buy-title-custom">
        <span>Browse and buy your</span>
        <span className="shifted-1">
          <span className="highlight">favorite guitars</span> with
        </span>
        <span className="shifted-2">VibeStrings.</span>
      </h2>
      <div className="browse-buy-badges">
        <img src={googlePlay} alt="Google Play" className="store-badge" />
        <img src={appStore} alt="App Store" className="store-badge" />
      </div>
    </div>
    <div className="browse-buy-phones-ellipse-wrapper">
      <img src={ellipseBg} alt="Decorative Ellipse" className="ellipse-bg-img" />
      <img src={feedLeft} alt="App Feed Left" className="phone-mockup left" />
      <img src={feedRight} alt="App Feed Right" className="phone-mockup right" />
    </div>
  </div>
</section>
  );
};

export default BrowseBuySection;
