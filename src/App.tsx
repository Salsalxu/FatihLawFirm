import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Beranda from './pages/Beranda';
import TentangKami from './pages/TentangKami';
import Layanan from './pages/Layanan';
import TimAdvokat from './pages/TimAdvokat';
import Kontak from './pages/Kontak';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-ink font-body text-cream">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/tentang-kami" element={<TentangKami />} />
            <Route path="/layanan" element={<Layanan />} />
            <Route path="/tim-advokat" element={<TimAdvokat />} />
            <Route path="/kontak" element={<Kontak />} />
            <Route path="*" element={<Beranda />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </BrowserRouter>
  );
}
