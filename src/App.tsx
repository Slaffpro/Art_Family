import { BrowserRouter, Routes, Route } from 'react-router-dom'; // ← было HashRouter
import { useState } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Portfolio from './components/Portfolio/Portfolio';
import Exhibitions from './components/Exhibitions/Exhibitions';
import Footer from './components/Footer/Footer';
import Contacts from './components/Contacts/Contacts';
import PromoBanner from './components/PromoBanner/PromoBanner';
import NewYearPage from './pages/NewYearPage/NewYearPage';
import type { ArtistId } from './data/artists';
import './App.css';

export default function App() {
  return (
    <BrowserRouter> {/* ← было HashRouter */}
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/happy-christmas" element={<NewYearPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function MainPage() {
  const [activeId, setActiveId] = useState<ArtistId | null>(null);

  const handleSelect = (id: ArtistId) => {
    setActiveId(id);
    setTimeout(() => {
      document.getElementById('portfolio')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  return (
    <div className="app">
      <Header />
      <PromoBanner />
      <Hero activeId={activeId} onSelect={handleSelect} />
      <Portfolio activeId={activeId} onSelect={handleSelect} />
      <Exhibitions />
      <Contacts />
      <Footer />
    </div>
  );
}