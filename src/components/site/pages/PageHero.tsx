import React from 'react';
import Reveal from '../Reveal';
import { Eyebrow } from '../ui';

interface PageHeroProps {
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

const PageHero: React.FC<PageHeroProps> = ({ image, eyebrow, title, subtitle }) => (
  <section className="relative min-h-[62vh] flex items-end overflow-hidden bg-[#141416]">
    <div className="absolute inset-0">
      <img src={image} alt={title} className="w-full h-full object-cover kb-kenburns" />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(20,20,22,0.4) 0%,rgba(20,20,22,0.55) 50%,rgba(20,20,22,0.92) 100%)' }} />
    </div>
    <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full pb-16 pt-36">
      <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>
      <Reveal delay={120}>
        <h1 className="mt-6 text-white font-bold tracking-tight leading-[1.0] text-[clamp(38px,6.5vw,76px)] max-w-4xl">
          {title}
        </h1>
      </Reveal>
      <Reveal delay={220}>
        <p className="mt-5 text-white/70 text-[17px] sm:text-[19px] leading-relaxed max-w-2xl">{subtitle}</p>
      </Reveal>
    </div>
  </section>
);

export default PageHero;
