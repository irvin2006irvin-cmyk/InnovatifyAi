import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';

type Page = 'home' | 'services' | 'pricing' | 'about' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={(p) => setCurrentPage(p as Page)} />;
      case 'services':
        return <Services onNavigate={(p) => setCurrentPage(p as Page)} />;
      case 'pricing':
        return <Pricing onNavigate={(p) => setCurrentPage(p as Page)} />;
      case 'about':
        return <About onNavigate={(p) => setCurrentPage(p as Page)} />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={(p) => setCurrentPage(p as Page)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080812]">
      <Navbar currentPage={currentPage} onNavigate={(p) => setCurrentPage(p as Page)} />
      <main>{renderPage()}</main>
      <Footer onNavigate={(p) => setCurrentPage(p as Page)} />
    </div>
  );
}
