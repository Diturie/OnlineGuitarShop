import React from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HeroPage from './components/HeroPage';
import BrandsSection from './components/BrandsSection';
import WhyVibeStrings from './components/WhyVibeStrings';
import BrowseBuySection from './components/BrowseBuySection';
import Footer from './components/Footer';
import ModelsPage from './components/ModelsPage';
import GuitarDetailsPage from './components/GuitarDetailsPage';
import { LanguageProvider } from './i18n/LanguageContext';

// GraphQL client configuration for API communication
const client = new ApolloClient({
  uri: 'https://graphql-api-brown.vercel.app/api/graphql',
  cache: new InMemoryCache(),
});

function App() {
  return (
    <ApolloProvider client={client}>
      <Router>
        <LanguageProvider>
          <div className="App">
            <Routes>
              {/* Home page route with all main sections */}
              <Route path="/" element={
                <>
                  <HeroPage />
                  <BrandsSection />
                  <WhyVibeStrings />
                  <BrowseBuySection />
                  <Footer />
                </>
              } />
              {/* Brand models page route */}
              <Route path="/brand/:brandId" element={<ModelsPage />} />
              {/* Individual guitar details page route */}
              <Route path="/brand/:brandId/model/:modelId" element={<GuitarDetailsPage />} />
            </Routes>
          </div>
        </LanguageProvider>
      </Router>
    </ApolloProvider>
  );
}

export default App;
