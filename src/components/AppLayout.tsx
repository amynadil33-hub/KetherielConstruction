import React, { useEffect, useState } from 'react';
import { PageId } from '@/data/site';
import Navbar from './site/Navbar';
import Footer from './site/Footer';
import Home from './site/pages/Home';
import About from './site/pages/About';
import Solar from './site/pages/Solar';
import Construction from './site/pages/Construction';
import Contact from './site/pages/Contact';

const SEO: Record<PageId, { title: string; desc: string }> = {
  home: {
    title: 'Ketheriel Builders | Maldives Construction & Rooftop Solar',
    desc: 'Premium construction and rooftop solar for guesthouses, resorts, villas and businesses across the Maldives. Building Maldives. Powering the Future.',
  },
  about: {
    title: 'About Us | Ketheriel Builders — Maldives Construction Company',
    desc: 'A Maldivian company focused on construction excellence, reliable delivery and renewable energy for islands, resorts and homes.',
  },
  solar: {
    title: 'Solar Services | Rooftop Solar for Guesthouses & Resorts Maldives',
    desc: 'Rooftop solar design, installation, hybrid systems and battery storage for resorts, guesthouses and commercial buildings in the Maldives.',
  },
  construction: {
    title: 'Construction Services | Ketheriel Builders Maldives',
    desc: 'Residential, commercial, resort and guesthouse construction, renovation, roofing and finishing works across the Maldives.',
  },
  contact: {
    title: 'Contact Us | Ketheriel Builders Maldives',
    desc: 'Request a quote for construction or rooftop solar in the Maldives. Contact Ketheriel Builders today.',
  },
};

const AppLayout: React.FC = () => {
  const [page, setPage] = useState<PageId>('home');

  const navigate = (id: PageId) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const seo = SEO[page];
    document.title = seo.title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', seo.desc);
  }, [page]);

  return (
    <div className="min-h-screen bg-[#f8f6f3] font-sans antialiased">
      <Navbar current={page} onNavigate={navigate} />
      <main>
        {page === 'home' && <Home onNavigate={navigate} />}
        {page === 'about' && <About onNavigate={navigate} />}
        {page === 'solar' && <Solar onNavigate={navigate} />}
        {page === 'construction' && <Construction onNavigate={navigate} />}
        {page === 'contact' && <Contact />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default AppLayout;
