import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PinPage } from './pages/PinPage';
import { EntryPage } from './pages/EntryPage';
import { HomePage } from './pages/HomePage';
import { InstagramPage } from './pages/InstagramPage';
import { WhatsAppPage } from './pages/WhatsAppPage';
import { GaleriaPage } from './pages/GaleriaPage';
import { TwitterPage } from './pages/TwitterPage';
import { MusicaPage } from './pages/MusicaPage';
import { NotasPage } from './pages/NotasPage';
import { BlockBlastPage } from './pages/BlockBlastPage';
import { RespuestasPage } from './pages/RespuestasPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<EntryPage />} />
        <Route path="/inicio" element={<HomePage />} />
        <Route path="/instagram" element={<InstagramPage />} />
        <Route path="/whatsapp" element={<WhatsAppPage />} />
        <Route path="/galeria" element={<GaleriaPage />} />
        <Route path="/twitter" element={<TwitterPage />} />
        <Route path="/musica" element={<MusicaPage />} />
        <Route path="/notas" element={<NotasPage />} />
        <Route path="/blockblast" element={<BlockBlastPage />} />
        <Route path="/preguntas" element={<RespuestasPage />} />
        <Route path="/respuestas" element={<RespuestasPage />} />
        <Route path="*" element={<EntryPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem('nh_unlocked') === '1',
  );

  const handleUnlock = () => {
    sessionStorage.setItem('nh_unlocked', '1');
    setUnlocked(true);
  };

  if (!unlocked) {
    return <PinPage onUnlock={handleUnlock} />;
  }

  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
