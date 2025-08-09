import React, { useContext } from 'react';
import { useQuery, gql } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { LanguageContext } from '../i18n/LanguageContext';
import './BrandsSection.css';

// GraphQL query to fetch all available guitar brands
const GET_BRANDS = gql`
  query GetBrands {
    findAllBrands {
      id
      name
    }
  }
`;

// Component to display available guitar brands in a grid layout
const BrandsSection: React.FC = () => {
  const { loading, error, data } = useQuery(GET_BRANDS);
  const brands = data?.findAllBrands || [];
  const navigate = useNavigate();
  const { t, language } = useContext(LanguageContext);

  // Organize brands into rows of 4 for better layout
  const rows: { id: string; name: string }[][] = [];
  for (let i = 0; i < brands.length; i += 4) {
    rows.push(brands.slice(i, i + 4));
  }

  // Highlight the localized phrase for "Best Brands" in the section title
  const highlightBrandPhrase = (text: string): React.ReactNode => {
    // For English, split "Featuring the Best Brands" into two parts
    // For other languages, highlight the last two words as orange
    if (language === 'en') {
      const words = text.split(' ');
      const lastTwoWords = words.slice(-2).join(' '); // "Best Brands"
      const beforeLastTwoWords = words.slice(0, -2).join(' '); // "Featuring the"
      
      return (
        <>
          {beforeLastTwoWords && <span>{beforeLastTwoWords} </span>}
          <span className="highlight">{lastTwoWords}</span>
        </>
      );
    } else {
      // For Macedonian and Albanian, highlight the last two words
      const words = text.split(' ');
      if (words.length >= 2) {
        const lastTwoWords = words.slice(-2).join(' ');
        const beforeLastTwoWords = words.slice(0, -2).join(' ');
        
        return (
          <>
            {beforeLastTwoWords && <span>{beforeLastTwoWords} </span>}
            <span className="highlight">{lastTwoWords}</span>
          </>
        );
      } else {
        // If less than 2 words, highlight the entire text
        return <span className="highlight">{text}</span>;
      }
    }
  };

  return (
    <section className="brands-section">
      {/* Section title and subtitle */}
      <div className="brands-title">
        {highlightBrandPhrase(t('brandsTitle'))}
      </div>
      <div className="brands-subtitle">
        {t('brandsSubtitle')}
      </div>
      
      {/* Grid layout for displaying brands */}
      <div className="brands-logos-rows">
        {loading && <span>Loading...</span>}
        {error && <span>Error loading brands.</span>}
        {!loading && !error && rows.map((row, idx) => (
          <div className="brands-row" key={idx}>
            {row.map((brand: { id: string; name: string }) => (
              <span
                key={brand.id}
                className="brand-fallback brand-clickable"
                onClick={() => navigate(`/brand/${brand.id}`)}
                tabIndex={0}
                role="button"
                onKeyDown={e => { if (e.key === 'Enter') navigate(`/brand/${brand.id}`); }}
              >
                {brand.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BrandsSection;
