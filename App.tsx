
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import BrowsePage from './components/BrowsePage';
import BusinessPage from './components/BusinessPage';

export type Page = 'home' | 'browse' | 'business';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('home');

  const navigateTo = useCallback((page: Page) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'browse':
        return <BrowsePage />;
      case 'business':
        return <BusinessPage />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="bg-brand-cream min-h-screen flex flex-col font-sans text-gray-800">
      <Header activePage={activePage} navigateTo={navigateTo} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
