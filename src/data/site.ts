// Single source of truth for Ketheriel Builders site content & imagery

const CDN = 'https://d64gsuwffb70l.cloudfront.net/';

export const IMAGES = {
  hero: CDN + '6a42e968382e0e118ce85dd7_1782770109662_1ec6aca0.jpg',
  construction: CDN + '6a42e968382e0e118ce85dd7_1782770128045_fd26fd59.jpg',
  solar: CDN + '6a42e968382e0e118ce85dd7_1782770145232_5b57e7b3.jpg',
  villas: [
    CDN + '6a42e968382e0e118ce85dd7_1782770171897_96406f1b.png',
    CDN + '6a42e968382e0e118ce85dd7_1782770174062_4b89bcb5.png',
    CDN + '6a42e968382e0e118ce85dd7_1782770167905_12c17403.jpg',
    CDN + '6a42e968382e0e118ce85dd7_1782770170787_ba18b447.jpg',
  ],
  solarArrays: [
    CDN + '6a42e968382e0e118ce85dd7_1782770201309_966ac74b.png',
    CDN + '6a42e968382e0e118ce85dd7_1782770191285_fbd0482e.jpg',
    CDN + '6a42e968382e0e118ce85dd7_1782770192437_5ebe48b7.jpg',
    CDN + '6a42e968382e0e118ce85dd7_1782770195633_98114d66.jpg',
  ],
  guesthouses: [
    CDN + '6a42e968382e0e118ce85dd7_1782770226194_cd391583.png',
    CDN + '6a42e968382e0e118ce85dd7_1782770224517_efd60e42.jpg',
    CDN + '6a42e968382e0e118ce85dd7_1782770225410_d1c30e19.jpg',
    CDN + '6a42e968382e0e118ce85dd7_1782770235003_1a7ba1b4.png',
  ],
  interiors: [
    CDN + '6a42e968382e0e118ce85dd7_1782770252283_e2a1ac0c.jpg',
    CDN + '6a42e968382e0e118ce85dd7_1782770258603_5fab2ee7.png',
    CDN + '6a42e968382e0e118ce85dd7_1782770259964_22c318c4.png',
  ],
};

export type PageId = 'home' | 'about' | 'solar' | 'construction' | 'contact';

export const NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'solar', label: 'Solar Services' },
  { id: 'construction', label: 'Construction Services' },
  { id: 'contact', label: 'Contact Us' },
];

export const CONTACT = {
  phone: '+960 777 0000',
  whatsapp: '9607770000',
  email: 'hello@ketherielbuilders.mv',
  address: 'MalÃ©, Republic of Maldives',
};

export const PROJECT_TYPES = [
  'Construction Project',
  'Rooftop Solar',
  'Renovation',
  'Resort / Guesthouse Project',
  'Commercial Project',
  'Other',
];

export const FEATURED_SERVICES = [
  { title: 'Rooftop Solar Systems', desc: 'High-efficiency solar arrays engineered for island sun.', tag: 'Energy' },
  { title: 'Resort Construction', desc: 'End-to-end build of resorts and guesthouse facilities.', tag: 'Build' },
  { title: 'Private Villas', desc: 'Bespoke luxury villas crafted to the waterline.', tag: 'Build' },
  { title: 'Hybrid Solar + Storage', desc: 'Battery-backed systems for true energy independence.', tag: 'Energy' },
  { title: 'Renovation & Remodeling', desc: 'Transform existing properties into modern spaces.', tag: 'Build' },
  { title: 'Roofing & Structural Works', desc: 'Durable structures built for the tropics.', tag: 'Build' },
  { title: 'Solar Maintenance', desc: 'Keep systems performing at peak output year-round.', tag: 'Energy' },
  { title: 'Project Management', desc: 'Single point of accountability, on time and on budget.', tag: 'Build' },
];

export const SOLAR_SERVICES = [
  { title: 'Rooftop Solar System Design', desc: 'Custom-engineered layouts that maximise generation on every available surface.' },
  { title: 'Solar Installation', desc: 'Certified installation teams delivering clean, safe, code-compliant systems.' },
  { title: 'Hybrid Solar Systems', desc: 'Grid + battery + generator orchestration for uninterrupted island power.' },
  { title: 'Battery Storage Solutions', desc: 'Store daytime energy and run through the night with smart storage.' },
  { title: 'Solar Maintenance', desc: 'Monitoring, cleaning and servicing to protect your investment.' },
  { title: 'Energy Saving Consultation', desc: 'Audits and modelling that reveal exactly where you save.' },
  { title: 'Solar for Guesthouses & Resorts', desc: 'Tailored programmes that cut operating costs for hospitality.' },
];

export const SOLAR_CLIENTS = [
  'Guesthouses', 'Resorts', 'Hotels', 'Commercial Buildings', 'Warehouses', 'Private Villas', 'Island Facilities',
];

export const CONSTRUCTION_SERVICES = [
  { title: 'Residential Construction', desc: 'Homes built to last in the island climate.' },
  { title: 'Commercial Construction', desc: 'Functional, modern commercial spaces.' },
  { title: 'Guesthouse & Hotel Construction', desc: 'Hospitality-grade builds, guest-ready.' },
  { title: 'Resort Support Construction', desc: 'Back-of-house and operational facilities.' },
  { title: 'Renovation & Remodeling', desc: 'Reimagine and upgrade existing properties.' },
  { title: 'Roofing Works', desc: 'Weather-sealed roofing built for the tropics.' },
  { title: 'Structural Works', desc: 'Engineered foundations and framing.' },
  { title: 'Interior & Finishing Works', desc: 'Refined finishes down to the last detail.' },
  { title: 'Project Management', desc: 'Coordinated delivery from permit to handover.' },
  { title: 'Maintenance & Repair Works', desc: 'Keeping assets in peak condition.' },
];

export const WHY_US = [
  { title: 'Island-Proven Delivery', desc: 'Logistics and methods refined for remote Maldivian sites.' },
  { title: 'Build + Power, One Team', desc: 'Construction and renewable energy under one roof.' },
  { title: 'Quality & Safety First', desc: 'Rigorous standards on every project, every day.' },
  { title: 'Future-Focused', desc: 'Sustainable practices that protect the islands we build on.' },
];

export const SUBSCRIBE_URL = 'https://famous.ai/api/crm/6a42e968382e0e118ce85dd7/subscribe';
