import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-brand-bgDark text-brand-textLight selection:bg-brand-gold/30 selection:text-white">
          <Navbar />
          
          {/* Pad the top area to offset the height of the fixed header */}
          <main className="flex-1 pt-[73px] lg:pt-[105px]">
            <AppRoutes />
          </main>

          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
