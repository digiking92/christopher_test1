import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeHero from './components/HomeHero';
import AboutView from './components/AboutView';
import VenturesView from './components/VenturesView';
import PortfolioView from './components/PortfolioView';
import WritingView from './components/WritingView';
import ContactView from './components/ContactView';

type ViewType = 'home' | 'about' | 'ventures' | 'portfolio' | 'writing' | 'contact';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedVentureId, setSelectedVentureId] = useState<string | undefined>(undefined);

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
  };

  const handleSelectVenture = (id: string) => {
    setSelectedVentureId(id);
  };

  const handleClearVentureSelection = () => {
    setSelectedVentureId(undefined);
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeHero
            onNavigate={handleNavigate}
            onSelectVenture={handleSelectVenture}
          />
        );
      case 'about':
        return <AboutView onNavigate={handleNavigate} />;
      case 'ventures':
        return (
          <VenturesView
            selectedVentureId={selectedVentureId}
            onClearSelection={handleClearVentureSelection}
            onNavigate={handleNavigate}
          />
        );
      case 'portfolio':
        return <PortfolioView onNavigate={handleNavigate} />;
      case 'writing':
        return <WritingView onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeHero
            onNavigate={handleNavigate}
            onSelectVenture={handleSelectVenture}
          />
        );
    }
  };

  return (
    <div id="personal-hq-root" className="min-h-screen bg-[#FCFBF9] flex flex-col justify-between font-sans selection:bg-[#91DB2A] selection:text-[#0B1A36]">
      {/* Premium Header */}
      <Header currentView={currentView} onNavigate={handleNavigate} />

      {/* Main View Area with Framer Motion transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Consistent Multi-Column Footer */}
      <Footer onNavigate={handleNavigate} onSelectVenture={handleSelectVenture} />
    </div>
  );
}
