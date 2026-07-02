import React, { useState } from 'react';
import { NAV, PageId, CONTACT, SUBSCRIBE_URL } from '@/data/site';
import { Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: PageId) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sms, setSms] = useState(true);
  const [done, setDone] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await fetch(SUBSCRIBE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          phone: phone || undefined,
          sms_opt_in: sms,
          source: 'footer-signup',
          tags: ['newsletter', 'ketheriel'],
        }),
      });
    } catch (_) { /* ignore */ }
    setDone(true);
    setEmail('');
    setPhone('');
  };

  return (
    <footer className="bg-[#141416] text-[#f8f6f3] pt-20 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-9 h-9 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#f4a261,#e76f51)' }}>
                <span className="text-[#141416] font-bold text-lg">K</span>
              </span>
              <span className="font-semibold tracking-tight text-[17px]">Ketheriel<span className="text-[#f4a261]">.</span></span>
            </div>
            <p className="text-[14px] leading-relaxed text-white/55 max-w-xs">
              Building Maldives. Powering the Future. Construction excellence and rooftop solar across the islands.
            </p>
          </div>

          <div>
            <h4 className="text-[13px] uppercase tracking-[0.18em] text-white/45 mb-5">Explore</h4>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button onClick={() => onNavigate(n.id)} className="text-[14px] text-white/70 hover:text-[#f4a261] transition-colors">
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] uppercase tracking-[0.18em] text-white/45 mb-5">Contact</h4>
            <ul className="space-y-4 text-[14px] text-white/70">
              <li className="flex items-center gap-3"><Phone size={16} className="text-[#f4a261]" /> {CONTACT.phone}</li>
              <li className="flex items-center gap-3"><Mail size={16} className="text-[#f4a261]" /> {CONTACT.email}</li>
              <li className="flex items-center gap-3"><MapPin size={16} className="text-[#f4a261]" /> {CONTACT.address}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] uppercase tracking-[0.18em] text-white/45 mb-5">Stay Updated</h4>
            {done ? (
              <p className="text-[14px] text-[#2a9d8f]">Thank you — you are on the list.</p>
            ) : (
              <form onSubmit={subscribe} className="space-y-3">
                <input
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-white/40 focus:outline-none focus:border-[#f4a261]"
                />
                <input
                  type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number (optional)"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-white/40 focus:outline-none focus:border-[#f4a261]"
                />
                <label className="flex items-start gap-2 text-[12px] text-white/50 leading-snug">
                  <input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} className="mt-0.5 accent-[#f4a261]" />
                  Text me updates. Msg &amp; data rates may apply. Reply STOP to unsubscribe.
                </label>
                <button type="submit" className="w-full rounded-lg py-2.5 text-[14px] font-medium text-[#141416]" style={{ background: '#f4a261' }}>
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[13px] text-white/40">© {new Date().getFullYear()} Ketheriel Builders. All rights reserved.</p>
          <p className="text-[13px] text-white/40">Construction &amp; Solar · Republic of Maldives</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
