import React, { useContext } from 'react';
import { useQuery, gql } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { LanguageContext } from '../i18n/LanguageContext';
import './BrandsSection.css';

const GET_BRANDS = gql`
  query GetBrands {
    findAllBrands {
      id
      name
    }
  }
`;

const BrandsSection: React.FC = () => {
  const { loading, error, data } = useQuery(GET_BRANDS);
  const brands = data?.findAllBrands || [];
  const navigate = useNavigate();
  const { t } = useContext(LanguageContext);

  // Split into rows of 4 for layout
  const rows = [];
  for (let i = 0; i < brands.length; i += 4) {
    rows.push(brands.slice(i, i + 4));
  }

  return (
    <section className="brands-section">
      <div className="brands-title">
        Featuring the <span className="highlight">Best Brands</span>
      </div>
      <div className="brands-subtitle">
        Select your preferred brand and explore our exquisite collection.
      </div>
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
