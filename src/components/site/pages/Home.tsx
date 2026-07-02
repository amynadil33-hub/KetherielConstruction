import React from 'react';
import { IMAGES, FEATURED_SERVICES, WHY_US, PageId } from '@/data/site';
import Reveal from '../Reveal';
import { Eyebrow, PrimaryBtn, GhostBtn, CTABanner } from '../ui';
import { ArrowRight, Sun, HardHat, Play } from 'lucide-react';

interface HomeProps { onNavigate: (id: PageId) => void; }

const portfolio = [
  ...IMAGES.villas, ...IMAGES.solarArrays, ...IMAGES.guesthouses, IMAGES.interiors[0],
];

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#f8f6f3]">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#141416]">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Maldives construction and solar" className="w-full h-full object-cover kb-kenburns" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(20,20,22,0.55) 0%,rgba(20,20,22,0.35) 40%,rgba(20,20,22,0.85) 100%)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full pt-28 pb-20">
          <div className="max-w-3xl">
            <Reveal delay={80}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] tracking-[0.18em] uppercase text-white/80 border border-white/20 backdrop-blur-md" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <Play size={13} className="text-[#f4a261]" /> Construction · Solar · Maldives
              </span>
            </Reveal>
            <Reveal delay={180}>
              <h1 className="mt-7 text-white font-bold tracking-tight leading-[0.98] text-[clamp(44px,8vw,92px)]">
                Ketheriel Builders
              </h1>
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-4 text-[clamp(20px,3vw,30px)] font-light text-white/85 tracking-tight">
                Building Maldives. <span className="text-[#f4a261]">Powering the Future.</span>
              </p>
            </Reveal>
            <Reveal delay={380}>
              <div className="mt-10 flex flex-wrap gap-4">
                <PrimaryBtn onClick={() => onNavigate('construction')}>
                  Explore Services <ArrowRight size={17} />
                </PrimaryBtn>
                <GhostBtn onClick={() => onNavigate('contact')}>Request a Quote</GhostBtn>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
          <span className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </section>

      {/* INTRO */}
      <section className="px-5 sm:px-8 py-28">
        <div className="max-w-5xl mx-auto text-center">
          <Reveal><Eyebrow dark>Who we are</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(28px,4.5vw,46px)] leading-[1.08]">
              A new generation of Maldivian construction and renewable energy.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 text-[17px] leading-relaxed text-[#1a1a1c]/65 max-w-3xl mx-auto">
              Ketheriel Builders delivers premium construction and rooftop solar for guesthouses, resorts, commercial
              buildings, private villas and island businesses across the Maldives. One trusted team — from foundation
              to finished rooftop, fully powered by the sun.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SPLIT */}
      <section className="px-5 sm:px-8 pb-28">
        <div className="max-w-7xl mx-auto grid gap-6 lg:grid-cols-2">
          {[
            { img: IMAGES.construction, icon: HardHat, kicker: 'Construction', title: 'Built for the islands', desc: 'Residential, commercial, resort and guesthouse projects engineered for the Maldivian climate.', page: 'construction' as PageId },
            { img: IMAGES.solar, icon: Sun, kicker: 'Solar Energy', title: 'Powered by the sun', desc: 'Rooftop solar, hybrid systems and battery storage that cut costs and boost independence.', page: 'solar' as PageId },
          ].map((s, i) => (
            <Reveal key={s.kicker} delay={i * 120}>
              <button onClick={() => onNavigate(s.page)} className="group relative w-full text-left overflow-hidden rounded-[24px] aspect-[4/5] sm:aspect-[16/13]">
                <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(20,20,22,0.1) 0%,rgba(20,20,22,0.85) 100%)' }} />
                <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end">
                  <s.icon size={26} className="text-[#f4a261] mb-4" />
                  <span className="text-[12px] uppercase tracking-[0.2em] text-white/60">{s.kicker}</span>
                  <h3 className="mt-2 text-white text-[28px] font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-white/70 text-[15px] max-w-md leading-relaxed">{s.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[14px] text-[#f4a261] font-medium">
                    Discover more <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="px-5 sm:px-8 py-24 bg-[#141416]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <Reveal><Eyebrow>What we do</Eyebrow></Reveal>
              <Reveal delay={100}>
                <h2 className="mt-5 text-white font-semibold tracking-tight text-[clamp(28px,4vw,44px)] leading-[1.08]">
                  Featured services
                </h2>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <button onClick={() => onNavigate('solar')} className="inline-flex items-center gap-2 text-[#f4a261] text-[15px] font-medium">
                View all services <ArrowRight size={16} />
              </button>
            </Reveal>
          </div>

          <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
            {FEATURED_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 4) * 80}>
                <div className="group h-full bg-[#1a1a1c] p-7 hover:bg-[#202023] transition-colors cursor-default">
                  <span className="text-[11px] uppercase tracking-[0.18em]" style={{ color: s.tag === 'Energy' ? '#2a9d8f' : '#f4a261' }}>{s.tag}</span>
                  <h3 className="mt-4 text-white text-[19px] font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-white/55 text-[14px] leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="px-5 sm:px-8 py-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Reveal><Eyebrow dark>Why choose us</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-6 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(28px,4vw,44px)]">
                The island advantage
              </h2>
            </Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_US.map((w, i) => (
              <Reveal key={w.title} delay={i * 100}>
                <div className="h-full rounded-2xl bg-white p-8 border border-black/5 shadow-sm hover:shadow-xl transition-shadow">
                  <span className="text-[34px] font-bold tracking-tight" style={{ color: '#f4a261' }}>0{i + 1}</span>
                  <h3 className="mt-4 text-[#1a1a1c] text-[19px] font-semibold tracking-tight">{w.title}</h3>
                  <p className="mt-3 text-[#1a1a1c]/60 text-[14px] leading-relaxed">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="px-5 sm:px-8 pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <Reveal><Eyebrow dark>Project showcase</Eyebrow></Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(28px,4vw,44px)]">
                Selected work across the Maldives
              </h2>
            </Reveal>
          </div>
          <div className="columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
            {portfolio.map((src, i) => (
              <Reveal key={i} delay={(i % 3) * 90}>
                <div className="mb-5 overflow-hidden rounded-2xl group">
                  <img src={src} alt={`Project ${i + 1}`} className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner onQuote={() => onNavigate('contact')} onExplore={() => onNavigate('construction')} />
    </div>
  );
};

export default Home;
