import React from 'react';
import Reveal from './Reveal';

export const Eyebrow: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <span
    className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.22em] font-medium"
    style={{ color: dark ? 'rgba(20,20,22,0.5)' : '#f4a261' }}
  >
    <span className="w-6 h-px" style={{ background: dark ? 'rgba(20,20,22,0.3)' : '#f4a261' }} />
    {children}
  </span>
);

export const PrimaryBtn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = '', ...rest }) => (
  <button
    {...rest}
    className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-[#141416] transition-transform hover:scale-[1.04] ${className}`}
    style={{ background: 'linear-gradient(135deg,#f4a261,#e9c46a)' }}
  >
    {children}
  </button>
);

export const GhostBtn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, className = '', ...rest }) => (
  <button
    {...rest}
    className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-white border border-white/30 backdrop-blur-md transition-colors hover:bg-white/10 ${className}`}
    style={{ background: 'rgba(255,255,255,0.04)' }}
  >
    {children}
  </button>
);

interface CTABannerProps {
  onQuote: () => void;
  onExplore?: () => void;
}

export const CTABanner: React.FC<CTABannerProps> = ({ onQuote, onExplore }) => (
  <section className="px-5 sm:px-8 py-24">
    <div className="max-w-7xl mx-auto">
      <Reveal>
        <div
          className="relative overflow-hidden rounded-[28px] px-8 sm:px-16 py-20 text-center"
          style={{ background: 'linear-gradient(135deg,#1a1a1c 0%,#232326 60%,#2a9d8f 220%)' }}
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-30" style={{ background: '#f4a261' }} />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-20" style={{ background: '#2a9d8f' }} />
          <div className="relative">
            <h2 className="text-white text-[clamp(28px,5vw,52px)] font-bold tracking-tight leading-[1.05] max-w-3xl mx-auto">
              Ready to build or power your next project?
            </h2>
            <p className="text-white/60 mt-5 max-w-xl mx-auto text-[16px] leading-relaxed">
              From foundation to rooftop solar, one team delivers it all across the Maldives.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <PrimaryBtn onClick={onQuote}>Request a Quote</PrimaryBtn>
              {onExplore && <GhostBtn onClick={onExplore}>Explore Services</GhostBtn>}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
