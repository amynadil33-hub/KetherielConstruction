import React, { useEffect, useState } from 'react';
import { NAV, PageId } from '@/data/site';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  current: PageId;
  onNavigate: (id: PageId) => void;
}

const Navbar: React.FC<NavbarProps> = ({ current, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: PageId) => {
    onNavigate(id);
    setOpen(false);
  };

  const onHome = current === 'home';
  const solid = scrolled || !onHome || open;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: solid ? 'rgba(20,20,22,0.72)' : 'transparent',
        backdropFilter: solid ? 'blur(14px)' : 'none',
        borderBottom: solid ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
        <button onClick={() => go('home')} className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#f4a261,#e76f51)' }}>
            <span className="text-[#141416] font-bold text-lg">K</span>
          </span>
          <span className="text-white font-semibold tracking-tight text-[17px] leading-none">
            Ketheriel<span className="text-[#f4a261]">.</span>
          </span>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="relative px-4 py-2 text-[14px] tracking-tight transition-colors"
              style={{ color: current === item.id ? '#f4a261' : 'rgba(248,246,243,0.78)' }}
            >
              {item.label}
              {current === item.id && (
                <span className="absolute left-4 right-4 -bottom-0.5 h-px bg-[#f4a261]" />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button
            onClick={() => go('contact')}
            className="px-5 py-2.5 rounded-full text-[14px] font-medium text-[#141416] transition-transform hover:scale-[1.03]"
            style={{ background: '#f8f6f3' }}
          >
            Request a Quote
          </button>
        </div>

        <button className="lg:hidden text-white p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 px-5 pb-6 pt-2" style={{ background: 'rgba(20,20,22,0.96)' }}>
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className="block w-full text-left py-3.5 text-[16px] border-b border-white/5"
              style={{ color: current === item.id ? '#f4a261' : 'rgba(248,246,243,0.85)' }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => go('contact')}
            className="mt-5 w-full px-5 py-3 rounded-full text-[15px] font-medium text-[#141416]"
            style={{ background: '#f8f6f3' }}
          >
            Request a Quote
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
