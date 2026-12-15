import { useState } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Portfolio from './components/Portfolio/Portfolio';
import Exhibitions from './components/Exhibitions/Exhibitions';
import Footer from './components/Footer/Footer';
import Contacts from './components/Contacts/Contacts';
import PromoBanner from './components/PromoBanner/PromoBanner';
import NewYearPage from './pages/NewYearPage/NewYearPage';
import SnowOverlay from './components/SnowOverlay/SnowOverlay';
import type { ArtistId } from './data/artists';
import './App.css';

type Page = 'main' | 'newyear';

export default function App() {
  // null = показаны обе половины, 'jeweler' | 'painter' = фокус на одном
  const [activeId, setActiveId] = useState<ArtistId | null>(null);
  const [page, setPage] = useState<Page>('main');

  const handleSelect = (id: ArtistId) => {
    setActiveId(id);
    // после перерисовки плавно скроллим к портфолио
    setTimeout(() => {
      document.getElementById('portfolio')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  // Если открыта новогодняя страница — рендерим её + снег
  if (page === 'newyear') {
    return (
      <>
        <NewYearPage onBack={() => setPage('main')} />
        <SnowOverlay />
      </>
    );
  }

  // Иначе — главная, БЕЗ снега
  return (
    <div className="app">
      <Header />
      <PromoBanner onClick={() => setPage('newyear')} />
      <Hero activeId={activeId} onSelect={handleSelect} />
      <Portfolio activeId={activeId} onSelect={handleSelect} />
      <Exhibitions />
      <Contacts />
      <Footer />
    </div>
  );
}