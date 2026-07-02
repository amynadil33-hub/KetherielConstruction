import React from 'react';
import { IMAGES, CONSTRUCTION_SERVICES, PageId } from '@/data/site';
import Reveal from '../Reveal';
import { Eyebrow, CTABanner } from '../ui';
import PageHero from './PageHero';
import { ArrowUpRight } from 'lucide-react';

interface ConstructionProps { onNavigate: (id: PageId) => void; }

const process = [
  { step: 'Consult', desc: 'We listen, survey the site, and understand your vision and budget.' },
  { step: 'Design', desc: 'Architectural planning, engineering and solar-ready specification.' },
  { step: 'Build', desc: 'Skilled crews deliver to spec with rigorous quality control.' },
  { step: 'Handover', desc: 'Finished, inspected and ready — with ongoing maintenance support.' },
];

const gallery = [...IMAGES.guesthouses, ...IMAGES.villas, ...IMAGES.interiors];

const Construction: React.FC<ConstructionProps> = ({ onNavigate }) => (
  <div className="bg-[#f8f6f3]">
    <PageHero
      image={IMAGES.construction}
      eyebrow="Construction Services"
      title="From foundation to finish, built to last."
      subtitle="A full spectrum of premium construction services for homes, hospitality and commercial properties across the Maldives."
    />

    {/* SERVICES PORTFOLIO LIST */}
    <section className="px-5 sm:px-8 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <Reveal><Eyebrow dark>Capabilities</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(26px,4vw,42px)]">
              Everything you need to build
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-px rounded-2xl overflow-hidden border border-black/5" style={{ background: 'rgba(0,0,0,0.06)' }}>
          {CONSTRUCTION_SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 5) * 60}>
              <div className="group bg-[#f8f6f3] hover:bg-white transition-colors px-6 sm:px-10 py-7 flex items-center gap-6">
                <span className="text-[15px] font-semibold text-[#f4a261] w-10 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[#1a1a1c] text-[19px] sm:text-[22px] font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1 text-[#1a1a1c]/55 text-[14px] sm:text-[15px]">{s.desc}</p>
                </div>
                <ArrowUpRight size={22} className="text-[#1a1a1c]/30 group-hover:text-[#f4a261] transition-colors shrink-0" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* GALLERY */}
    <section className="px-5 sm:px-8 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <Reveal><Eyebrow dark>Portfolio</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(26px,4vw,42px)]">
              Crafted spaces, island-wide
            </h2>
          </Reveal>
        </div>
        <div className="grid gap-5 grid-cols-2 lg:grid-cols-3">
          {gallery.map((src, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <div className={`overflow-hidden rounded-2xl group ${i % 5 === 0 ? 'row-span-2 aspect-[3/5]' : 'aspect-[4/3]'}`}>
                <img src={src} alt={`Build ${i + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* PROCESS */}
    <section className="bg-[#141416] px-5 sm:px-8 py-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Reveal><Eyebrow>How we work</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-white font-semibold tracking-tight text-[clamp(26px,4vw,42px)]">
              A clear path to handover
            </h2>
          </Reveal>
        </div>
        <div className="grid gap-8 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 100}>
              <div className="relative">
                <span className="text-[#f4a261] text-[42px] font-bold tracking-tight">0{i + 1}</span>
                <h3 className="mt-3 text-white text-[20px] font-semibold tracking-tight">{p.step}</h3>
                <p className="mt-3 text-white/55 text-[14px] leading-relaxed">{p.desc}</p>
                {i < process.length - 1 && <span className="hidden md:block absolute top-5 right-0 w-1/2 h-px bg-white/10" />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CTABanner onQuote={() => onNavigate('contact')} onExplore={() => onNavigate('solar')} />
  </div>
);

export default Construction;
