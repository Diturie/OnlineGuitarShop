import React from 'react';
import butterflyIcon from '../assets/logos/butterfly-icon.svg';
import instagramIcon from '../assets/icons/icon-instagram.svg';
import twitterIcon from '../assets/icons/icon-twitter.svg';
import facebookIcon from '../assets/icons/icon-facebook.svg';
import './Footer.css';
import { useLanguage } from '../i18n/LanguageContext';

// Footer component with brand info, navigation links, social media, and language switcher
const Footer: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <footer className="footer-section">
      <div className="footer-main">
        {/* Left section: Brand information and contact details */}
        <div className="footer-brand-contact">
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

        {/* Center section: Navigation links organized in columns */}
        <div className="footer-links">
          <div className="footer-column">
            <div className="footer-heading">{t('pages')}</div>
            <a href="#">{t('store')}</a>
            <a href="#">{t('collections')}</a>
            <a href="#">{t('support')}</a>
          </div>
          <div className="footer-column">
            <div className="footer-heading">{t('product')}</div>
            <a href="#">{t('terms')}</a>
            <a href="#">{t('privacyPolicy')}</a>
            <a href="#">{t('copyright')}</a>
          </div>
          <div className="footer-column">
            <div className="footer-heading">{t('followUs')}</div>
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

        {/* Right section: Language selection controls */}
        <div className="footer-language-switcher" style={{ top: -6, right: 8 }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => setLanguage('al' as any)}
              aria-pressed={language === 'al'}
              style={{
                width: 34, height: 34, minWidth: 34, minHeight: 34, borderRadius: '50%',
                border: '2px solid #ff6a00', background: language === 'al' ? '#ff6a00' : '#fff',
                color: language === 'al' ? '#fff' : '#ff6a00', display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem',
                cursor: 'pointer', lineHeight: 1, padding: 0, boxSizing: 'border-box'
              }}
              title="Shqip"
            >
              AL
            </button>
            <button
              type="button"
              onClick={() => setLanguage('mk' as any)}
              aria-pressed={language === 'mk'}
              style={{
                width: 34, height: 34, minWidth: 34, minHeight: 34, borderRadius: '50%',
                border: '2px solid #ff6a00', background: language === 'mk' ? '#ff6a00' : '#fff',
                color: language === 'mk' ? '#fff' : '#ff6a00', display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem',
                cursor: 'pointer', lineHeight: 1, padding: 0, boxSizing: 'border-box'
              }}
              title="Македонски"
            >
              MK
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en' as any)}
              aria-pressed={language === 'en'}
              style={{
                width: 34, height: 34, minWidth: 34, minHeight: 34, borderRadius: '50%',
                border: '2px solid #ff6a00', background: language === 'en' ? '#ff6a00' : '#fff',
                color: language === 'en' ? '#fff' : '#ff6a00', display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem',
                cursor: 'pointer', lineHeight: 1, padding: 0, boxSizing: 'border-box'
              }}
              title="English"
            >
              ENG
            </button>
          </div>
        </div>
      </div>
      
      {/* Bottom section: Copyright information */}
      <div className="footer-bottom">
        <div>© 2022 Copyright VibeStrings</div>
      </div>
    </footer>
  );
};

export default Footer;
