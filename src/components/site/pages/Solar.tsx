import React from 'react';
import { IMAGES, SOLAR_SERVICES, SOLAR_CLIENTS, PageId } from '@/data/site';
import Reveal from '../Reveal';
import { Eyebrow, PrimaryBtn, CTABanner } from '../ui';
import PageHero from './PageHero';
import { Sun, ArrowRight, Zap, BatteryCharging, LineChart } from 'lucide-react';
import SolarCalculator from '../SolarCalculator';

interface SolarProps { onNavigate: (id: PageId) => void; }

const stats = [
  { icon: Zap, value: 'Up to 70%', label: 'Energy cost reduction' },
  { icon: BatteryCharging, value: '24/7', label: 'Power with storage' },
  { icon: LineChart, value: '25 yrs', label: 'System lifespan' },
];

const Solar: React.FC<SolarProps> = ({ onNavigate }) => (
  <div className="bg-[#f8f6f3]">
    <PageHero
      image={IMAGES.solarArrays[0]}
      eyebrow="Solar Energy Solutions"
      title="Reduce costs. Power your island independently."
      subtitle="Rooftop solar for guesthouses, resorts, commercial buildings, villas and island facilities across the Maldives."
    />

    {/* MESSAGE BAND */}
    <section className="bg-[#141416] px-5 sm:px-8 py-20">
      <div className="max-w-5xl mx-auto text-center">
        <Reveal>
          <Sun size={36} className="text-[#f4a261] mx-auto" />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="mt-7 text-white font-semibold tracking-tight text-[clamp(26px,4.4vw,46px)] leading-[1.1]">
            Reduce energy costs. Increase energy independence. <span className="text-[#f4a261]">Build a cleaner island future.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.icon size={26} className="text-[#2a9d8f] mx-auto" />
                <p className="mt-4 text-white text-[30px] font-bold tracking-tight">{s.value}</p>
                <p className="text-white/50 text-[14px] mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

    {/* CLIENT TYPES */}
    <section className="px-5 sm:px-8 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Reveal><Eyebrow dark>Who we power</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(26px,4vw,42px)]">
              Solar built for every island property
            </h2>
          </Reveal>
        </div>
        <div className="flex flex-wrap gap-3">
          {SOLAR_CLIENTS.map((c, i) => (
            <Reveal key={c} delay={(i % 4) * 70}>
              <span className="inline-block px-6 py-3 rounded-full text-[15px] font-medium bg-white border border-black/5 text-[#1a1a1c] hover:border-[#f4a261] transition-colors">
                {c}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* SAVINGS CALCULATOR */}
    <SolarCalculator />


    {/* SERVICES */}
    <section className="px-5 sm:px-8 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SOLAR_SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-[22px] bg-[#141416] p-8 hover:bg-[#1d1d20] transition-colors">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ background: 'rgba(244,162,97,0.14)' }}>
                  <span className="text-[#f4a261] text-[18px] font-bold">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-white text-[20px] font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-white/55 text-[14px] leading-relaxed">{s.desc}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[13px] text-[#f4a261] opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight size={14} />
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={200}>
            <div className="h-full rounded-[22px] p-8 flex flex-col justify-between" style={{ background: 'linear-gradient(135deg,#2a9d8f,#1f7a6f)' }}>
              <div>
                <h3 className="text-white text-[22px] font-semibold tracking-tight">Ready to go solar?</h3>
                <p className="mt-3 text-white/80 text-[14px] leading-relaxed">Get a free energy assessment for your property.</p>
              </div>
              <div className="mt-8">
                <PrimaryBtn onClick={() => onNavigate('contact')}>Request a Quote <ArrowRight size={16} /></PrimaryBtn>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* VISUAL */}
    <section className="px-5 sm:px-8 pb-28">
      <div className="max-w-7xl mx-auto grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {IMAGES.solarArrays.map((src, i) => (
          <Reveal key={i} delay={(i % 4) * 80}>
            <div className="overflow-hidden rounded-2xl aspect-square group">
              <img src={src} alt={`Solar install ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <CTABanner onQuote={() => onNavigate('contact')} onExplore={() => onNavigate('construction')} />
  </div>
);

export default Solar;
