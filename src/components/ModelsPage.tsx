import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LanguageContext } from '../i18n/LanguageContext';
import Footer from './Footer';
import './ModelsPage.css';
import brandBackgroundSvg from '../assets/images/brand-background.svg';

// Type definitions for guitar models and brands
interface Model {
  id: string;
  name: string;
  type: string;
  image: string;
  price: number;
}

interface Brand {
  id: string;
  name: string;
}

const PAGE_SIZE = 8;

// Component to display guitar models for a specific brand with filtering and pagination
const ModelsPage: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>();
  const navigate = useNavigate();
  const { t } = useContext(LanguageContext);
  const [brand, setBrand] = useState<Brand | null>(null);
  const [models, setModels] = useState<Model[]>([]);
  const [filteredModels, setFilteredModels] = useState<Model[]>([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [types, setTypes] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  // Fetch brand information and models on component mount
  useEffect(() => {
    // Fetch brand info
    fetch('https://graphql-api-brown.vercel.app/api/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `query { findUniqueBrand(id: "${brandId}") { id name } }`
      })
    })
      .then(res => res.json())
      .then(res => setBrand(res.data.findUniqueBrand));

    // Fetch models for brand
    fetch('https://graphql-api-brown.vercel.app/api/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `query { findBrandModels(id: "${brandId}", sortBy: {field: name, order: ASC}) { id name type image price } }`
      })
    })
      .then(res => res.json())
      .then(res => {
        setModels(res.data.findBrandModels);
        setFilteredModels(res.data.findBrandModels);
        setTypes(Array.from(new Set(res.data.findBrandModels.map((m: Model) => m.type))));
      });
  }, [brandId]);

  // Filter models based on search and type selection
  useEffect(() => {
    let filtered = models;
    if (search) {
      filtered = filtered.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (type) {
      filtered = filtered.filter(m => m.type === type);
    }
    setFilteredModels(filtered);
    setPage(1); // Reset to first page on filter/search change
  }, [search, type, models]);

  // Pagination logic
  const totalResults = filteredModels.length;
  const totalPages = Math.ceil(totalResults / PAGE_SIZE);
  const pagedModels = filteredModels.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const firstRow = pagedModels.slice(0, 4);
  const secondRow = pagedModels.length > 4 ? pagedModels.slice(4) : [];

  // Generate pagination numbers with ellipsis for large page counts
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (page <= 4) {
        pages.push(1, 2, 3, 4, 5, '...', totalPages);
      } else if (page >= totalPages - 3) {
        pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', page - 1, page, page + 1, '...', totalPages);
      }
    }
    return pages;
  };

  // Navigate to guitar details page
  const handleModelClick = (modelId: string) => {
    navigate(`/brand/${brandId}/model/${modelId}`);
  };

  return (
    <div className="models-page">
      {/* Background decorative image */}
      <div className="models-top-bg" style={{
        position: 'absolute',
        top: 0,
        right: 0,
        left: 0,
        width: '100vw',
        height: '459px',
        zIndex: 0
      }}>
        <img 
          src={brandBackgroundSvg} 
          alt="Brand Background" 
          className="models-top-bg-image"
          style={{
            position: 'absolute',
            top: 0,
            right: 0
          }}
        />
      </div>
      
      {/* Header with navigation and brand info */}
      <div className="models-header-bar" style={{ position: 'relative', zIndex: 1 }}>
        <div className="models-header-left">
          <div className="models-back-home" onClick={() => navigate('/')}>{t('backToHome')}</div>
          <div className="models-header-logo-title">
            <img src={require('../assets/logos/butterfly-icon.svg').default} alt="VibeStrings Logo" className="models-header-logo" />
            <span className="models-header-title">VibeStrings</span>
          </div>
        </div>
      </div>
      
      {/* Hero section with brand name and description */}
      <div className="models-hero" style={{ position: 'relative', zIndex: 1 }}>
        <div className="models-hero-text">
          <h1>
            {t('playLikeRockstar')}
          </h1>
          <p>{t('playLikeRockstarDesc')}</p>
        </div>
        <div className="models-hero-bg" style={{ background: 'none' }}>
          {/* Brand name displayed vertically */}
          <div className="models-hero-brand">
            {brand?.name?.split(' ').map((word, index) => (
              <span key={index}>{word}</span>
            ))}
          </div>
        </div>
      </div>
      
            
      {/* Section title (above filters) */}
      <div className="models-selection-title" style={{ textAlign: 'right', marginRight: 20 }}>
        {(() => {
          const fullText = t('checkOutSelection');
          const words = fullText.split(' ');
          const lastWord = words[words.length - 1];
          const beforeLastWord = words.slice(0, -1).join(' ');
          
          return (
            <>
              {beforeLastWord && <span>{beforeLastWord} </span>}
              <span className="orange">{lastWord}</span>
            </>
          );
        })()}
      </div>
            
      {/* Filter and search controls */}
      <div className="models-filters">
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <span className="material-icons models-filter-icon">filter_list</span>
          <select value={type} onChange={e => setType(e.target.value)} className="models-type-filter">
            <option value="">{t('filterByType')}</option>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <span className="material-icons models-filter-icon">search</span>
          <input
            type="text"
            className="models-search-bar"
            placeholder={t('searchByName')}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Models grid display */}
      <div className="models-frame">
        <div className="models-list-row">
          {firstRow.map(model => (
            <div className="model-card model-card-bordered" key={model.id} onClick={() => handleModelClick(model.id)}>
              <img src={model.image} alt={model.name} className="model-image" />
              <div className="model-name">{model.name}</div>
              <div className="model-price">${model.price}</div>
            </div>
          ))}
        </div>
        {secondRow.length > 0 && (
          <div className="models-list-row">
            {secondRow.map(model => (
              <div className="model-card model-card-bordered" key={model.id} onClick={() => handleModelClick(model.id)}>
                <img src={model.image} alt={model.name} className="model-image" />
                <div className="model-name">{model.name}</div>
                <div className="model-price">${model.price}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Pagination controls and results count */}
      <div className="models-pagination-bar">
        <div className="models-results-count">
          {t('showingResults')} {pagedModels.length} {t('from')} <span className="models-results-total">{totalResults}</span>
        </div>
        <div className="models-pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>&lt;</button>
          {getPageNumbers().map((p, i) =>
            typeof p === 'number' ? (
              <button
                key={p}
                className={p === page ? 'active' : ''}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ) : (
              <span key={i} className="models-pagination-ellipsis">{p}</span>
            )
          )}
          <button disabled={page === totalPages || totalPages === 0} onClick={() => setPage(page + 1)}>&gt;</button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ModelsPage;
