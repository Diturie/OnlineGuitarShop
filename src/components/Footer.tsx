import React from 'react';
import butterflyIcon from '../assets/logos/butterfly-icon.svg';
import instagramIcon from '../assets/icons/icon-instagram.svg';
import twitterIcon from '../assets/icons/icon-twitter.svg';
import facebookIcon from '../assets/icons/icon-facebook.svg';
import './Footer.css';
import { useLanguage } from '../i18n/LanguageContext';

const Footer: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <footer className="footer-section">
      <div className="footer-main">
        <div className="footer-brand-contact" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginLeft: '-20px' }}>
          <div className="footer-brand">
            <img src={butterflyIcon} alt="VibeStrings Logo" className="footer-logo" />
            <span className="footer-title">VibeStrings</span>
          </div>
          <div className="footer-contact">
            <div className="footer-contact-item">
              <span className="material-icons" style={{ fontSize: '1.2rem', color: '#888', marginRight: '6px' }}>mail</span>
              <span>Enquiry@VibeStrings.com</span>
            </div>
            <div className="footer-contact-item">
              <span className="material-icons" style={{ fontSize: '1.2rem', color: '#888', marginRight: '6px' }}>location_on</span>
              <span>San Francisco.</span>
            </div>
          </div>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <div className="footer-heading">PAGES</div>
            <a href="#">{t('store')}</a>
            <a href="#">{t('collections')}</a>
            <a href="#">{t('support')}</a>
          </div>
          <div className="footer-column">
            <div className="footer-heading">PRODUCT</div>
            <a href="#">Terms</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Copyright</a>
          </div>
          <div className="footer-column" style={{ alignItems: 'flex-end' }}>
            <div className="footer-heading" style={{ marginRight: '16px' }}>FOLLOW US</div>
            <div className="footer-social-icons">
              <a href="#" className="footer-social-icon" title="Facebook">
                <img src={facebookIcon} alt="Facebook" style={{ width: '28px', height: '28px' }} />
              </a>
              <a href="#" className="footer-social-icon" title="Instagram">
                <img src={instagramIcon} alt="Instagram" style={{ width: '28px', height: '28px' }} />
              </a>
              <a href="#" className="footer-social-icon" title="Twitter">
                <img src={twitterIcon} alt="Twitter" style={{ width: '28px', height: '28px' }} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-social-icons">
          {/* Removed social media links as icons are no longer available */}
        </div>
        <div className="footer-language-switcher" style={{ position: 'absolute', right: '-50px', top: '-5px', border: '2px solid #ccc', borderRadius: '8px', padding: '10px 22px', background: '#f5f5f5' }}>
          <select
            id="language-select"
            value={language}
            onChange={e => setLanguage(e.target.value as any)}
            style={{ marginLeft: '0px', fontSize: '1.15rem', border: 'none', background: 'transparent', outline: 'none', color: '#222', fontWeight: 500 }}
          >
            <option value="en">English</option>
            <option value="mk">Македонски</option>
            <option value="al">Shqip</option>
          </select>
        </div>
      </div>
      <div className="footer-bottom" style={{ marginTop: '40px', paddingBottom: '20px' }}>
        <div>© 2022 Copyright VibeStrings</div>
      </div>
    </footer>
  );
};

export default Footer;
