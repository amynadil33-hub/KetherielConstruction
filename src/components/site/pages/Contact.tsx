import React, { useState } from 'react';
import { IMAGES, PROJECT_TYPES, CONTACT, SUBSCRIBE_URL } from '@/data/site';
import Reveal from '../Reveal';
import { Eyebrow } from '../ui';
import PageHero from './PageHero';
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: PROJECT_TYPES[0], message: '' });
  const [sms, setSms] = useState(true);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setBusy(true);
    try {
      await fetch(SUBSCRIBE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          name: form.name,
          phone: form.phone || undefined,
          sms_opt_in: sms,
          source: 'contact-form',
          tags: ['contact', 'quote', form.type],
        }),
      });
    } catch (_) { /* ignore */ }
    setBusy(false);
    setSent(true);
  };

  const waLink = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent('Hi Ketheriel Builders, I would like to request a quote.')}`;

  return (
    <div className="bg-[#f8f6f3]">
      <PageHero
        image={IMAGES.interiors[0]}
        eyebrow="Contact Us"
        title="Let's build or power your next project."
        subtitle="Tell us about your project and our team will respond with a tailored quote."
      />

      <section className="px-5 sm:px-8 py-24">
        <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-5">
          {/* FORM */}
          <Reveal className="lg:col-span-3">
            <div className="rounded-[24px] bg-white border border-black/5 p-7 sm:p-10 shadow-sm">
              <Eyebrow dark>Request a quote</Eyebrow>
              {sent ? (
                <div className="py-16 text-center">
                  <CheckCircle2 size={48} className="text-[#2a9d8f] mx-auto" />
                  <h3 className="mt-5 text-[#1a1a1c] text-[24px] font-semibold tracking-tight">Thank you, {form.name.split(' ')[0]}!</h3>
                  <p className="mt-3 text-[#1a1a1c]/60">We have received your request and will be in touch shortly.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" required value={form.name} onChange={(v) => set('name', v)} placeholder="Your full name" />
                    <Field label="Email" required type="email" value={form.email} onChange={(v) => set('email', v)} placeholder="you@email.com" />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Phone (optional)" type="tel" value={form.phone} onChange={(v) => set('phone', v)} placeholder="+960 ..." />
                    <div>
                      <label className="block text-[13px] font-medium text-[#1a1a1c]/70 mb-2">Project type</label>
                      <select
                        value={form.type} onChange={(e) => set('type', e.target.value)}
                        className="w-full rounded-xl border border-black/10 bg-[#f8f6f3] px-4 py-3 text-[15px] text-[#1a1a1c] focus:outline-none focus:border-[#f4a261]"
                      >
                        {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[#1a1a1c]/70 mb-2">Message</label>
                    <textarea
                      rows={5} value={form.message} onChange={(e) => set('message', e.target.value)}
                      placeholder="Tell us about your project..."
                      className="w-full rounded-xl border border-black/10 bg-[#f8f6f3] px-4 py-3 text-[15px] text-[#1a1a1c] focus:outline-none focus:border-[#f4a261] resize-none"
                    />
                  </div>
                  <label className="flex items-start gap-2 text-[12px] text-[#1a1a1c]/55 leading-snug">
                    <input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} className="mt-0.5 accent-[#f4a261]" />
                    Text me updates. Msg &amp; data rates may apply. Reply STOP to unsubscribe.
                  </label>
                  <button
                    type="submit" disabled={busy}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-[#141416] transition-transform hover:scale-[1.03] disabled:opacity-60"
                    style={{ background: 'linear-gradient(135deg,#f4a261,#e9c46a)' }}
                  >
                    {busy ? 'Sending...' : 'Request a Quote'} <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* INFO */}
          <Reveal delay={120} className="lg:col-span-2">
            <div className="space-y-6">
              <div className="rounded-[24px] bg-[#141416] p-8">
                <h3 className="text-white text-[20px] font-semibold tracking-tight">Company contact</h3>
                <ul className="mt-6 space-y-5">
                  <ContactRow icon={Phone} label="Phone" value={CONTACT.phone} href={`tel:${CONTACT.phone}`} />
                  <ContactRow icon={Mail} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
                  <ContactRow icon={MapPin} label="Location" value={CONTACT.address} />
                </ul>
                <a
                  href={waLink} target="_blank" rel="noopener noreferrer"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-[15px] font-medium text-white transition-transform hover:scale-[1.02]"
                  style={{ background: '#25D366' }}
                >
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
              </div>

              <div className="rounded-[24px] overflow-hidden border border-black/5 bg-white">
                <div className="relative aspect-[4/3] bg-[#e8e4dd]">
                  <iframe
                    title="Ketheriel Builders location"
                    className="w-full h-full"
                    loading="lazy"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=73.4%2C4.1%2C73.6%2C4.25&layer=mapnik&marker=4.1755%2C73.5093"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[13px] uppercase tracking-[0.18em] text-[#1a1a1c]/40">Find us</p>
                  <p className="mt-1 text-[#1a1a1c] text-[15px] font-medium">{CONTACT.address}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

const Field: React.FC<{ label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; required?: boolean }> = ({ label, value, onChange, placeholder, type = 'text', required }) => (
  <div>
    <label className="block text-[13px] font-medium text-[#1a1a1c]/70 mb-2">{label}</label>
    <input
      type={type} required={required} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className="w-full rounded-xl border border-black/10 bg-[#f8f6f3] px-4 py-3 text-[15px] text-[#1a1a1c] focus:outline-none focus:border-[#f4a261]"
    />
  </div>
);

const ContactRow: React.FC<{ icon: any; label: string; value: string; href?: string }> = ({ icon: Icon, label, value, href }) => {
  const inner = (
    <div className="flex items-center gap-4">
      <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(244,162,97,0.14)' }}>
        <Icon size={18} className="text-[#f4a261]" />
      </span>
      <div>
        <p className="text-white/40 text-[12px] uppercase tracking-[0.15em]">{label}</p>
        <p className="text-white text-[15px] mt-0.5">{value}</p>
      </div>
    </div>
  );
  return href ? <li><a href={href} className="block hover:opacity-80 transition-opacity">{inner}</a></li> : <li>{inner}</li>;
};

export default Contact;
