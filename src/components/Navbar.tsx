import { useState, useEffect, useRef } from 'react';
import { Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const navItems = [
    { name: "● Our Course - Unseen Realities", path: "/our-cause" },
    { name: "● Luohu Vaginoplasty", path: "/luohu-vaginoplasty" },
    { name: "● Our Work", path: "/our-work" },
    { name: "● About Us", path: "/about-us" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Only trigger expansion on mobile/tablet (less than lg breakpoint)
      if (window.innerWidth < 1024) {
        setIsExpanded(true);
        
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        
        timeoutRef.current = setTimeout(() => {
          setIsExpanded(false);
        }, 1800); // Shrink back after 1.8 seconds of no scrolling
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <motion.nav 
      animate={{ 
        height: isExpanded ? 'auto' : '48px',
        backgroundColor: isExpanded ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.1)'
      }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-2 flex flex-col justify-center backdrop-blur-sm overflow-hidden"
    >
      <div className="flex items-center justify-between w-full h-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center">
            <img 
              src="https://sheunbinds-web-1408365510.cos.ap-guangzhou.myqcloud.com/SheUnbinds-Web/1-NavBar/logo.png" 
              alt="She Unbinds Logo" 
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>
          
          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className="text-[11px] font-medium text-brand-green hover:opacity-70 transition-opacity whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/connect-with-us" className="px-3 py-1 border border-brand-green rounded-full text-[10px] font-medium text-brand-green hover:bg-brand-green hover:text-white transition-all">
            Contact Us
          </Link>
          <button className="p-1 text-brand-green hover:opacity-70 transition-opacity">
            <Globe size={16} />
          </button>
        </div>
      </div>

      {/* Mobile Nav Items (Visible when expanded) */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden flex flex-wrap gap-x-4 gap-y-2 py-4 border-t border-brand-green/10 mt-2"
          >
            {navItems.map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                className="text-[10px] font-medium text-brand-green hover:opacity-70 transition-opacity whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
