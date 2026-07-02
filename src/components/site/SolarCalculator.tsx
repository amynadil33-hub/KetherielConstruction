import React, { useEffect, useMemo, useRef, useState } from 'react';
import Reveal from './Reveal';
import { Eyebrow } from './ui';
import { Sun, Wallet, TrendingUp, Gauge, Clock, Zap } from 'lucide-react';

// --- Maldives solar assumptions ---
const TARIFF_USD_PER_KWH = 0.32;        // typical island electricity tariff (USD)
const PEAK_SUN_HOURS = 5.5;             // strong Maldivian irradiance
const PERFORMANCE_RATIO = 0.78;         // real-world derate
const COST_PER_KW_USD = 1100;          // installed cost per kW

// Property profiles: how much of the bill solar can realistically offset
const PROFILES: { id: string; label: string; offset: number }[] = [
  { id: 'guesthouse', label: 'Guesthouse', offset: 0.78 },
  { id: 'resort', label: 'Resort', offset: 0.7 },
  { id: 'hotel', label: 'Hotel', offset: 0.72 },
  { id: 'commercial', label: 'Commercial', offset: 0.75 },
  { id: 'warehouse', label: 'Warehouse', offset: 0.85 },
  { id: 'villa', label: 'Private Villa', offset: 0.82 },
  { id: 'facility', label: 'Island Facility', offset: 0.8 },
];

function useCountUp(target: number, duration = 900) {
  const [val, setVal] = useState(0);
  const raf = useRef<number>();
  const fromRef = useRef(0);
  useEffect(() => {
    const start = performance.now();
    const from = fromRef.current;
    const animate = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = from + (target - from) * eased;
      setVal(current);
      if (t < 1) raf.current = requestAnimationFrame(animate);
      else fromRef.current = target;
    };
    raf.current = requestAnimationFrame(animate);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [target, duration]);
  return val;
}

const fmtUSD = (n: number) =>
  '$' + Math.round(n).toLocaleString('en-US');

const SolarCalculator: React.FC = () => {
  const [profileId, setProfileId] = useState('guesthouse');
  const [bill, setBill] = useState(800); // monthly USD bill

  const profile = PROFILES.find((p) => p.id === profileId)!;

  const results = useMemo(() => {
    const monthlySavings = bill * profile.offset;
    const annualSavings = monthlySavings * 12;

    // energy offset -> system size
    const offsetMonthlyKwh = (bill * profile.offset) / TARIFF_USD_PER_KWH;
    const offsetDailyKwh = offsetMonthlyKwh / 30;
    const systemKw = offsetDailyKwh / (PEAK_SUN_HOURS * PERFORMANCE_RATIO);

    const systemCost = systemKw * COST_PER_KW_USD;
    const paybackYears = annualSavings > 0 ? systemCost / annualSavings : 0;
    const co2Tonnes = (systemKw * PEAK_SUN_HOURS * 365 * PERFORMANCE_RATIO * 0.0007); // ~0.7kg CO2/kWh

    return { monthlySavings, annualSavings, systemKw, systemCost, paybackYears, co2Tonnes };
  }, [bill, profile]);

  const monthly = useCountUp(results.monthlySavings);
  const annual = useCountUp(results.annualSavings);
  const size = useCountUp(results.systemKw);
  const payback = useCountUp(results.paybackYears);

  const cards = [
    { icon: Wallet, label: 'Monthly savings', value: fmtUSD(monthly), accent: '#2a9d8f' },
    { icon: TrendingUp, label: 'Annual savings', value: fmtUSD(annual), accent: '#f4a261' },
    { icon: Gauge, label: 'System size', value: `${size.toFixed(1)} kW`, accent: '#2a9d8f' },
    { icon: Clock, label: 'Payback period', value: `${payback.toFixed(1)} yrs`, accent: '#f4a261' },
  ];

  return (
    <section className="px-5 sm:px-8 py-24 bg-[#f8f6f3]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <Reveal><Eyebrow dark>Savings calculator</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-6 text-[#1a1a1c] font-semibold tracking-tight text-[clamp(26px,4vw,42px)]">
              Estimate your solar savings
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-4 text-[#1a1a1c]/55 max-w-2xl mx-auto text-[15px]">
              Based on Maldivian solar irradiance ({PEAK_SUN_HOURS} peak sun hours/day). Adjust the inputs to see an instant estimate.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-5 lg:items-stretch">
          {/* INPUTS */}
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-[24px] bg-[#141416] p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <Sun size={22} className="text-[#f4a261]" />
                <span className="text-white/60 text-[12px] uppercase tracking-[0.18em]">Your property</span>
              </div>

              {/* property chips */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                {PROFILES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setProfileId(p.id)}
                    className="px-4 py-2 rounded-full text-[13px] font-medium transition-colors"
                    style={{
                      background: profileId === p.id ? '#f4a261' : 'rgba(255,255,255,0.06)',
                      color: profileId === p.id ? '#141416' : 'rgba(248,246,243,0.75)',
                      border: '1px solid ' + (profileId === p.id ? '#f4a261' : 'rgba(255,255,255,0.1)'),
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* bill slider */}
              <div className="mt-10">
                <div className="flex items-baseline justify-between">
                  <span className="text-white/60 text-[12px] uppercase tracking-[0.18em]">Avg monthly bill</span>
                  <span className="text-white text-[26px] font-bold tracking-tight">{fmtUSD(bill)}</span>
                </div>
                <input
                  type="range" min={100} max={10000} step={50}
                  value={bill} onChange={(e) => setBill(Number(e.target.value))}
                  className="kb-range mt-5 w-full"
                  style={{
                    background: `linear-gradient(90deg,#f4a261 0%,#f4a261 ${((bill - 100) / 9900) * 100}%,rgba(255,255,255,0.12) ${((bill - 100) / 9900) * 100}%,rgba(255,255,255,0.12) 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-[11px] text-white/35">
                  <span>$100</span><span>$10,000</span>
                </div>
              </div>

              <div className="mt-10 rounded-2xl p-5 flex items-start gap-3" style={{ background: 'rgba(42,157,143,0.12)' }}>
                <Zap size={18} className="text-[#2a9d8f] mt-0.5 shrink-0" />
                <p className="text-white/70 text-[13px] leading-relaxed">
                  Estimated CO₂ avoided: <span className="text-white font-semibold">{results.co2Tonnes.toFixed(1)} tonnes/year</span>.
                  Indicative figures — request a quote for an exact assessment.
                </p>
              </div>
            </div>
          </Reveal>

          {/* RESULTS */}
          <div className="lg:col-span-3 grid gap-5 sm:grid-cols-2">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={i * 90}>
                <div className="h-full rounded-[22px] bg-white border border-black/5 p-7 shadow-sm hover:shadow-xl transition-shadow">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: c.accent + '22' }}>
                    <c.icon size={20} style={{ color: c.accent }} />
                  </div>
                  <p className="mt-5 text-[#1a1a1c]/50 text-[13px] uppercase tracking-[0.14em]">{c.label}</p>
                  <p className="mt-2 text-[#1a1a1c] text-[34px] sm:text-[38px] font-bold tracking-tight tabular-nums">{c.value}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={360} className="sm:col-span-2">
              <div className="rounded-[22px] p-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: 'linear-gradient(135deg,#2a9d8f,#1f7a6f)' }}>
                <p className="text-white text-[15px]">
                  Estimated system cost <span className="font-bold">{fmtUSD(results.systemCost)}</span> · {profile.label}
                </p>
                <span className="text-white/80 text-[13px]">Lock in this estimate with a free assessment →</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolarCalculator;
