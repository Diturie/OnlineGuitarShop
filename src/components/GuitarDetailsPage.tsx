import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LanguageContext } from '../i18n/LanguageContext';
import Footer from './Footer';
import './GuitarDetailsPage.css';
import brandBackgroundSvg from '../assets/images/brand-background.svg';

interface Specs {
  bodyWood: string;
  neckWood: string;
  fingerboardWood: string;
  pickups: string;
  tuners: string;
  scaleLength: string;
  bridge: string;
}

interface Musician {
  name: string;
  musicianImage: string;
  bands: string[];
}

interface Model {
  id: string;
  name: string;
  description: string;
  image: string;
  specs: Specs;
  musicians: Musician[];
}

const GuitarDetailsPage: React.FC = () => {
  const { brandId, modelId } = useParams<{ brandId: string; modelId: string }>();
  const navigate = useNavigate();
  const { t } = useContext(LanguageContext);
  const [model, setModel] = useState<Model | null>(null);
  const [tab, setTab] = useState<'specs' | 'musicians'>('specs');
  const [musicianPage, setMusicianPage] = useState(0);

  useEffect(() => {
    fetch('https://graphql-api-brown.vercel.app/api/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `query { findUniqueModel(brandId: "${brandId}", modelId: "${modelId}") { id name description image specs { bodyWood neckWood fingerboardWood pickups tuners scaleLength bridge } musicians { name musicianImage bands } } }`
      })
    })
      .then(res => res.json())
      .then(res => setModel(res.data.findUniqueModel));
  }, [brandId, modelId]);

  const musicians = model?.musicians || [];
  const musiciansPerPage = 2;
  const totalMusicianPages = Math.ceil(musicians.length / musiciansPerPage);
  const displayedMusicians = musicians.slice(musicianPage * musiciansPerPage, (musicianPage + 1) * musiciansPerPage);

  return (
    <div className="guitar-details-page">
      <div className="guitar-header-bar">
        <div className="guitar-header-left">
          <div className="guitar-back-list" onClick={() => navigate(-1)}>{t('backToList')}</div>
          <div className="guitar-header-logo-title">
            <img src={require('../assets/logos/butterfly-icon.svg').default} alt="VibeStrings Logo" className="guitar-header-logo" />
            <span className="guitar-header-title">VibeStrings</span>
          </div>
        </div>
      </div>
      <div className="guitar-hero">
        {/* Orange background with guitar image */}
        <div style={{
          position: 'absolute',
          top: -120,
          right: 0,
          left: 0,
          width: '100vw',
          height: '459px',
          zIndex: 0,
          overflow: 'hidden',
          pointerEvents: 'none'
        }}>
          <img 
            src={brandBackgroundSvg} 
            alt="Brand Background" 
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              height: '100%',
              width: '672px',
              objectFit: 'cover',
              borderRadius: '0 0 0 120px',
              zIndex: 1,
               /* Remove white space at top */
            }}
          />
          {model?.image && (
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              right: '5%', /* Moved further to the right side */
              transform: 'translate(0, -50%)', 
              textAlign: 'center',
              zIndex: 2,
              width: '350px' /* Increased container width for larger guitar */
            }}>
              <img 
                src={model.image} 
                alt={model.name} 
                className="guitar-hero-image" 
                style={{ 
                  width: '120%', 
                  height: 'auto',
                  filter: 'drop-shadow(0px 10px 20px rgba(0, 0, 0, 0.2))',
                  transform: 'rotate(-50deg)',
                  mixBlendMode: 'multiply', // Removes white background
                  objectFit: 'contain',
                  maxHeight: '350px' // Increased size of the guitar
                }} 
              />
            </div>
          )}
        </div>
        
        <div className="guitar-hero-text" style={{ position: 'relative', zIndex: 2 }}>
          <h1>{model?.name}</h1>
        </div>
      </div>
      <div className={`guitar-tabs-bar ${tab === 'musicians' ? 'active-musicians' : 'active-specs'}`}>
        <div className={`guitar-tab${tab === 'specs' ? ' active' : ''}`} onClick={() => setTab('specs')}>{t('specification')}</div>
        <div className={`guitar-tab${tab === 'musicians' ? ' active' : ''}`} onClick={() => setTab('musicians')}>{t('whoPlaysIt')}</div>
      </div>
      <div className="guitar-tab-content">
        {tab === 'specs' && model && (
          <div className="guitar-specs-content">
            <div className="guitar-description">{model.description}</div>
            <ul className="guitar-specs-list">
              <li>Body Wood: {model.specs.bodyWood}</li>
              <li>Neck Wood: {model.specs.neckWood}</li>
              <li>Fingerboard Wood: {model.specs.fingerboardWood}</li>
              <li>Pickups: {model.specs.pickups}</li>
              <li>Tuners: {model.specs.tuners}</li>
              <li>Scale Length: {model.specs.scaleLength}</li>
              <li>Bridge: {model.specs.bridge}</li>
            </ul>
          </div>
        )}
        {tab === 'musicians' && (
          <div className="guitar-musicians-content">
            <div className="guitar-musicians-list">
              {displayedMusicians.map((musician, idx) => (
                <div className="guitar-musician-card" key={idx}>
                  <img src={musician.musicianImage} alt={musician.name} className="guitar-musician-image" />
                  <div className="guitar-musician-name">{musician.name}</div>
                  {musician.bands && musician.bands.length > 0 && (
                    <div className="guitar-musician-bands">{musician.bands.join(', ')}</div>
                  )}
                </div>
              ))}
            </div>
            {totalMusicianPages > 1 && (
              <div className="guitar-musicians-pagination">
                {Array.from({ length: totalMusicianPages }).map((_, i) => (
                  <button
                    key={i}
                    className={i === musicianPage ? 'active' : ''}
                    onClick={() => setMusicianPage(i)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default GuitarDetailsPage;
