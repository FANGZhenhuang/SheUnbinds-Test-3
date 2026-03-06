import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OurCause from './pages/OurCause';
import LuohuVaginoplasty from './pages/LuohuVaginoplasty';
import OurWork from './pages/OurWork';
import AboutUs from './pages/AboutUs';
import ConnectWithUs from './pages/ConnectWithUs';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-page relative">
      <ScrollToTop />
      {/* Background Image Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/0-Background/background-colour.png" 
          alt="Page Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-cause" element={<OurCause />} />
            <Route path="/luohu-vaginoplasty" element={<LuohuVaginoplasty />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/connect-with-us" element={<ConnectWithUs />} />
          </Routes>
        </main>
        
        <footer className="py-12 px-6 text-center text-xs text-brand-green/50">
          <p>© {new Date().getFullYear()} She Unbinds. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
