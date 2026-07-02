import React from 'react';
import { IMAGES, PageId } from '@/data/site';
import Reveal from '../Reveal';
import { Eyebrow, CTABanner } from '../ui';
import PageHero from './PageHero';
import { Target, Eye, ShieldCheck, Leaf, Award } from 'lucide-react';

interface AboutProps { onNavigate: (id: PageId) => void; }

const differentiators = [
  { title: 'One team, build + power', desc: 'Construction and renewable energy delivered together — no fragmented contractors.' },
  { title: 'Island-tested logistics', desc: 'We move people, materials and machinery across the Maldives reliably.' },
  { title: 'Transparent delivery', desc: 'Clear timelines, honest budgets, and a single point of accountability.' },
  { title: 'Future-ready design', desc: 'Every build is solar-ready and energy efficient from day one.' },
  { title: 'Hospitality fluency', desc: 'We understand resorts and guesthouses — minimal disruption, guest-ready results.' },
];

const commitments = [
  { icon: Award, title: 'Quality', desc: 'Premium materials and craftsmanship that endure the tropical climate.' },
  { icon: ShieldCheck, title: 'Safety', desc: 'Rigorous on-site safety standards protecting our teams and clients.' },
  { icon: Leaf, title: 'Sustainability', desc: 'Renewable energy and responsible practices for a cleaner island future.' },
];

const About: React.FC<AboutProps> = ({ onNavigate }) => (
  <div className="bg-[#f8f6f3]">
    <PageHero
      image={IMAGES.villas[0]}
      eyebrow="About Ketheriel Builders"
      title="A Maldivian company building what comes next."
      subtitle="Construction excellence, reliable delivery and renewable energy — purpose-built for island life."
    />

    {/* STORY */}
    <section className="px-5 sm:px-8 py-28">
      <div className="max-w-7xl mx-auto grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="overflow-hidden rounded-[24px]">
            <img src={IMAGES.guesthouses[0]} alt="Our story" className="w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <Eyebrow dark>Our story</Eyebrow>
            <h2 className="mt-6 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(26px,3.6vw,42px)] leading-[1.1]">
              Founded on trust. Driven by the future.
            </h2>
            <p className="mt-6 text-[16px] leading-relaxed text-[#1a1a1c]/65">
              Ketheriel Builders was founded to raise the standard of construction across the Maldives — and to bring
              clean, reliable solar power to the islands that need it most. We work with guesthouses, resorts,
              commercial properties and homeowners who expect more than the ordinary.
            </p>
            <p className="mt-5 text-[16px] leading-relaxed text-[#1a1a1c]/65">
              From a single villa to a full resort facility, our promise is the same: practical infrastructure,
              delivered on time, finished to a premium standard, and built to power itself for decades to come.
            </p>
          </div>
        </Reveal>
      </div>
    </section>

    {/* MISSION / VISION */}
    <section className="px-5 sm:px-8 pb-28">
      <div className="max-w-7xl mx-auto grid gap-6 md:grid-cols-2">
        {[
          { icon: Target, label: 'Mission', text: 'To deliver dependable construction and renewable energy that empowers island businesses, communities and homes across the Maldives.' },
          { icon: Eye, label: 'Vision', text: 'A Maldives where every building is beautifully built, energy independent, and ready for a cleaner, brighter future.' },
        ].map((m, i) => (
          <Reveal key={m.label} delay={i * 120}>
            <div className="h-full rounded-[24px] bg-[#141416] p-10 sm:p-12">
              <m.icon size={28} className="text-[#f4a261]" />
              <h3 className="mt-6 text-white text-[24px] font-semibold tracking-tight">{m.label}</h3>
              <p className="mt-4 text-white/60 text-[16px] leading-relaxed">{m.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* DIFFERENTIATORS */}
    <section className="px-5 sm:px-8 pb-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <Reveal><Eyebrow dark>What makes us different</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(26px,4vw,42px)]">
              Built differently, on purpose
            </h2>
          </Reveal>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d, i) => (
            <Reveal key={d.title} delay={(i % 3) * 100}>
              <div className="h-full rounded-2xl bg-white p-8 border border-black/5 hover:shadow-xl transition-shadow">
                <span className="text-[28px] font-bold text-[#f4a261]">0{i + 1}</span>
                <h3 className="mt-4 text-[#1a1a1c] text-[18px] font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-3 text-[#1a1a1c]/60 text-[14px] leading-relaxed">{d.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* COMMITMENT */}
    <section className="px-5 sm:px-8 pb-28">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <Reveal><Eyebrow dark>Our commitment</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(26px,4vw,42px)]">
              Quality, safety, sustainability
            </h2>
          </Reveal>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {commitments.map((c, i) => (
            <Reveal key={c.title} delay={i * 120}>
              <div className="h-full rounded-2xl p-8 text-center border" style={{ background: 'rgba(42,157,143,0.06)', borderColor: 'rgba(42,157,143,0.18)' }}>
                <div className="mx-auto w-14 h-14 rounded-full flex items-center justify-center" style={{ background: '#2a9d8f' }}>
                  <c.icon size={24} className="text-white" />
                </div>
                <h3 className="mt-5 text-[#1a1a1c] text-[20px] font-semibold tracking-tight">{c.title}</h3>
                <p className="mt-3 text-[#1a1a1c]/60 text-[14px] leading-relaxed">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CTABanner onQuote={() => onNavigate('contact')} onExplore={() => onNavigate('construction')} />
  </div>
);

export default About;
