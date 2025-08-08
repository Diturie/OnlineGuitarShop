import React from 'react';
import { useLanguage } from './i18n/LanguageContext';


const Footer = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <footer>
      {/* Example usage of translations */}
      <div>{t('pages')}</div>
      <div>{t('store')}</div>
      <div>{t('collections')}</div>
      <div>{t('support')}</div>
      {/* ...other footer content... */}

      {/* Language switcher example */}
      <select value={language} onChange={e => setLanguage(e.target.value as any)}>
        <option value="en">English</option>
        <option value="mk">Македонски</option>
        <option value="al">Shqip</option>
      </select>
    </footer>
  );
};

export default Footer;