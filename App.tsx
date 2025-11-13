
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Swap from './pages/Swap';
import Liquidity from './pages/Liquidity';
import Pools from './pages/Pools';
import History from './pages/History';
import Settings from './pages/Settings';
import { Toaster } from 'react-hot-toast';

type Page = 'Home' | 'Swap' | 'Liquidity' | 'Pools' | 'History' | 'Settings';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Swap');

  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <Home />;
      case 'Swap':
        return <Swap />;
      case 'Liquidity':
        return <Liquidity />;
      case 'Pools':
        return <Pools />;
      case 'History':
        return <History />;
      case 'Settings':
        return <Settings />;
      default:
        return <Swap />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        {renderPage()}
      </main>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: '',
          style: {
            background: '#1f2937',
            color: '#f3f4f6',
            border: '1px solid #374151',
          },
        }}
      />
    </div>
  );
};

export default App;
