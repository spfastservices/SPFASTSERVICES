/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import heroLaptopFast from './assets/hero_laptop_fast.webp?inline';
import aboutHandshakeFast from './assets/about_handshake_fast.webp?inline';
import ctaMegaphoneFast from './assets/cta_megaphone_fast.webp?inline';
import cardFrontFast from './assets/card_front_fast.webp?inline';
import cardBackFast from './assets/card_back_fast.webp?inline';
import {
  Globe,
  CreditCard,
  Image as ImageIcon,
  Heart,
  Mail,
  FileCheck2,
  FileText,
  Calculator,
  IdCard,
  FileSpreadsheet,
  Printer,
  Wand2,
  PenTool,
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
  Headphones,
  Award,
  Search,
  CheckCircle,
  Copy,
  ChevronRight,
  X,
  MapPin,
  Send,
  Eye,
  Instagram,
  RotateCw,
  HelpCircle,
  ChevronDown,
  Star,
  Check,
  Zap,
  ArrowRight,
  Menu,
  Home,
  LayoutGrid,
  Info,
  Smartphone,
  Users
} from 'lucide-react';

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  hindi?: string;
  category: 'web' | 'print' | 'gov' | 'wedding';
  iconAccent: string;
  icon: React.ReactNode;
  turnaround: string;
  highlights: string[];
  defaultMessage: string;
}

const PHONE_NUMBER = '7089900654';
const WHATSAPP_NUMBER = '917089900654';
const EMAIL_ADDRESS = 'spfastservices@gmail.com';

const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    title: 'Website Designing & Development',
    subtitle: 'Business | Personal | E-Commerce',
    category: 'web',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <Globe className="w-6 h-6" />,
    turnaround: '2–4 Days Delivery',
    highlights: [
      'Responsive Mobile & Desktop Layouts',
      'Fast Loading & SEO-Ready Structure',
      'Domain, SSL & Hosting Setup Support',
      'WhatsApp Order & Payment Integration'
    ],
    defaultMessage:
      'Hello SP Fast Services, I want to inquire about Website Designing & Development.'
  },
  {
    id: 'visiting-cards',
    title: 'Visiting Cards',
    subtitle: 'Premium Design & Printing',
    category: 'print',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <CreditCard className="w-6 h-6" />,
    turnaround: '24–48 Hours + Courier',
    highlights: [
      'Matte, Gloss, Velvet & Textured Stock',
      'Spot UV & Gold Foil Stamping Options',
      'Custom Corporate Brand Layouts',
      'Pan-India Doorstep Courier Delivery'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Visiting Cards.'
  },
  {
    id: 'banner-designing',
    title: 'Banner Designing',
    subtitle: 'Social Media | Flex Hoarding | Prints',
    category: 'print',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <ImageIcon className="w-6 h-6" />,
    turnaround: 'Same Day / 24 Hours',
    highlights: [
      'High-Resolution Flex & Hoarding Print Files',
      'Shopfront, Standee & Rollup Displays',
      'Festival & Promotional Social Graphics',
      'Print-Ready CorelDRAW / PDF Exports'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Banner Designing.'
  },
  {
    id: 'wedding-links',
    title: 'Wedding Links',
    subtitle: 'Create & Share Your Wedding Link',
    category: 'wedding',
    iconAccent: 'bg-[#FEF6E6] text-[#B45309]',
    icon: <Heart className="w-6 h-6" />,
    turnaround: 'Same Day Delivery',
    highlights: [
      'Interactive Couple Microsite & Link',
      'Google Maps Venue Pin & RSVP Form',
      'Ceremony Schedule & Photo Gallery',
      'Instant 1-Tap WhatsApp Sharing'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Wedding Links.'
  },
  {
    id: 'wedding-invitation-links',
    title: 'Wedding Invitation Links',
    subtitle: 'Digital | Beautiful | Unique',
    category: 'wedding',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <Mail className="w-6 h-6" />,
    turnaround: '12–24 Hours',
    highlights: [
      'Animated Digital Video & PDF Invites',
      'Custom Background Music & Shlokas',
      'Event Countdown Timer',
      'Eco-Friendly & Easy Guest Forwarding'
    ],
    defaultMessage:
      'Hello SP Fast Services, I want to inquire about Wedding Invitation Links.'
  },
  {
    id: 'digital-cards',
    title: 'Digital Cards',
    subtitle: 'Smart E-Card | Clickable Links',
    hindi: 'डिजिटल कार्ड',
    category: 'web',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <Smartphone className="w-6 h-6" />,
    turnaround: 'Same Day Delivery',
    highlights: [
      '1-Tap Call, WhatsApp & Email Buttons',
      'Embedded Google Maps & Social Links',
      'Interactive Product & Service Catalog',
      'Unlimited Sharing with QR Code'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Digital Cards.'
  },
  {
    id: 'gst-registration',
    title: 'GST Registration',
    subtitle: 'New Filing & Tax Compliance',
    hindi: 'जी.एस.टी. रजिस्ट्रेशन',
    category: 'gov',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <FileCheck2 className="w-6 h-6" />,
    turnaround: '2–3 Working Days',
    highlights: [
      'New GST Application & ARN Tracking',
      'Document Verification Before Submission',
      'Monthly & Quarterly Return Guidance',
      'Support for Proprietors, Firms & Companies'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about GST Registration.'
  },
  {
    id: 'tin-registration',
    title: 'TIN Registration',
    subtitle: 'Tax Identification Number',
    hindi: 'टिन रजिस्ट्रेशन',
    category: 'gov',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <FileText className="w-6 h-6" />,
    turnaround: '1–2 Working Days',
    highlights: [
      'Tax Identification Number Processing',
      'Government Portal Verification Support',
      'Error-Free Document Preparation',
      'Digital Certificate Delivery'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about TIN Registration.'
  },
  {
    id: 'tds-filing',
    title: 'TDS Filing',
    subtitle: 'Quarterly | Annual Filing',
    category: 'gov',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <Calculator className="w-6 h-6" />,
    turnaround: 'Same / Next Day Filing',
    highlights: [
      '24Q, 26Q & 27Q Quarterly Statements',
      'Form 16 & Form 16A Generation',
      'Challan Reconciliation & Audit Check',
      'Late Fee & Notice Prevention Support'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about TDS Filing.'
  },
  {
    id: 'pan-card-services',
    title: 'Pan Card Services',
    subtitle: 'New | Correction | Reprint',
    category: 'gov',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <IdCard className="w-6 h-6" />,
    turnaround: 'e-PAN in 24–48 Hours',
    highlights: [
      'New PAN Application & e-PAN',
      'Name, Father Name & DOB Correction',
      'Damaged / Lost PVC Card Reprint',
      'Minor to Major PAN Update'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Pan Card Services.'
  },
  {
    id: 'document-services',
    title: 'Document Services',
    subtitle: 'All Types of Documents & Attestation',
    category: 'gov',
    iconAccent: 'bg-[#FEF6E6] text-[#B45309]',
    icon: <FileSpreadsheet className="w-6 h-6" />,
    turnaround: 'Same / Next Day',
    highlights: [
      'Affidavit & Notary Draft Preparation',
      'Name Correction & Gazette Guidance',
      'Certificate Attestation Support',
      'Online Form Filling & Applications'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Document Services.'
  },
  {
    id: 'printing-scanning',
    title: 'Printing & Scanning',
    subtitle: 'Color | B/W | Digital Printouts',
    category: 'print',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <Printer className="w-6 h-6" />,
    turnaround: 'Instant / Same Day',
    highlights: [
      'Sharp Laser Color & B/W Prints',
      'High-DPI Document & Photo Scanning',
      'Spiral, Wiro & Hard Book Binding',
      'Project Reports, Brochures & Flyers'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Printing & Scanning.'
  },
  {
    id: 'photo-editing',
    title: 'Photo Editing',
    subtitle: 'Enhance | Retouch Designs',
    category: 'print',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <Wand2 className="w-6 h-6" />,
    turnaround: '2–6 Hours',
    highlights: [
      'Clean Background Removal & Replacement',
      'Old Photo Restoration & Colorization',
      'Portrait Retouching & Color Correction',
      'E-Commerce Product Listing Edits'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Photo Editing.'
  },
  {
    id: 'logo-designing',
    title: 'Logo Designing',
    subtitle: 'Business | Brand | Social Media',
    category: 'web',
    iconAccent: 'bg-[#FEF6E6] text-[#B45309]',
    icon: <PenTool className="w-6 h-6" />,
    turnaround: '24–48 Hours',
    highlights: [
      '100% Original Vector Master Files',
      'Multiple Brand Concepts Included',
      'Transparent PNG, SVG & Print PDF',
      'Social Profile & Watermark Variants'
    ],
    defaultMessage: 'Hello SP Fast Services, I want to inquire about Logo Designing.'
  },
  {
    id: 'social-media-designs',
    title: 'Social Media Designs',
    subtitle: 'Post | Banner | Reel Cover & More',
    category: 'web',
    iconAccent: 'bg-[#EEF4FF] text-[#0B358D]',
    icon: <Instagram className="w-6 h-6" />,
    turnaround: 'Same Day Delivery',
    highlights: [
      'Instagram Posts, Carousels & Reel Covers',
      'YouTube Thumbnails & Channel Banners',
      'Facebook Ad Creatives & Page Covers',
      'Branded Festival Greeting Templates'
    ],
    defaultMessage:
      'Hello SP Fast Services, I want to inquire about Social Media Designs.'
  }
];

const FAQS = [
  {
    q: 'How fast do you deliver digital services like PAN Card, GST, Websites, and Wedding Links?',
    a: 'Most digital requests—such as PAN Card updates, Digital Wedding Links, Logos, and Social Media creatives—are completed within 24 to 48 hours. Complete custom websites typically launch in 2 to 4 days.'
  },
  {
    q: 'Do you ship printed Visiting Cards and Banners across India?',
    a: 'Yes. We offer Pan-India courier delivery across all 28 states and 8 union territories. Digital proofs are shared on WhatsApp for your approval before printing.'
  },
  {
    q: 'What documents are needed for GST Registration or PAN Card services?',
    a: 'For GST: PAN Card, Aadhaar Card, business address proof, and bank details. For PAN Card: Aadhaar Card linked with an active mobile number. Message us on WhatsApp and we guide you step-by-step.'
  },
  {
    q: 'How do payments and pricing work?',
    a: 'We share a clear upfront quote on WhatsApp before starting any work—no hidden fees. Payments are accepted via UPI (Google Pay, PhonePe, Paytm), Net Banking, and Bank Transfer.'
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceItem | null>(null);
  const [showCardModal, setShowCardModal] = useState<boolean>(false);
  const [cardFlipSide, setCardFlipSide] = useState<'front' | 'back'>('front');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isChatWidgetOpen, setIsChatWidgetOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeNav, setActiveNav] = useState<string>('home');

  // Quote Form state
  const [customName, setCustomName] = useState('');
  const [customPhone, setCustomPhone] = useState('');
  const [customService, setCustomService] = useState(SERVICES[0].title);
  const [customNotes, setCustomNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveServiceModal(null);
        setShowCardModal(false);
        setMobileMenuOpen(false);
        setIsChatWidgetOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'about', 'gallery', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2800);
  };

  const filteredServices = SERVICES.filter((srv) => {
    const matchesCat = selectedCategory === 'all' || srv.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      srv.title.toLowerCase().includes(q) ||
      srv.subtitle.toLowerCase().includes(q) ||
      (srv.hindi && srv.hindi.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const handleOpenWhatsApp = (message: string) => {
    const encoded = encodeURIComponent(message);
    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`Copied ${label} to clipboard`);
  };

  const handleCustomFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const cleanedPhone = customPhone.replace(/\D/g, '');
    if (!customName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit WhatsApp or phone number.');
      return;
    }

    const fullMsg = `Hello SP Fast Services,\n\nNew Service Inquiry:\n- Name: ${customName.trim()}\n- Phone: ${customPhone.trim()}\n- Service: ${customService}\n- Details: ${customNotes.trim() || 'Looking for pricing and timeline details'}`;
    handleOpenWhatsApp(fullMsg);
    setFormSent(true);
    showToast('Opening WhatsApp with your request');
    setTimeout(() => setFormSent(false), 4500);
  };

  const scrollToSection = (id: string, navKey: string) => {
    setActiveNav(navKey);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0B1A3C] font-body relative overflow-x-hidden pb-16 md:pb-0">
      {/* TOP UTILITY STRIP */}
      <div className="bg-[#05112E] text-slate-200 text-xs border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`tel:+91${PHONE_NUMBER}`}
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors whitespace-nowrap font-medium tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{PHONE_NUMBER}</span>
            </a>
            <span className="text-blue-700 hidden sm:inline" aria-hidden="true">|</span>
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{EMAIL_ADDRESS}</span>
            </a>
            <span className="text-blue-700 hidden md:inline" aria-hidden="true">|</span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Pan India Service</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-slate-300">
            <button
              type="button"
              onClick={() => handleOpenWhatsApp('Hello SP Fast Services, I want to inquire about your services.')}
              className="hover:text-emerald-400 transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
              aria-label="WhatsApp Support"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp Desk</span>
            </button>
          </div>
        </div>
      </div>

      {/* CURVED WHITE HEADER (3-Zone Top Bar Contract) */}
      <header className="md:sticky md:top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(7,26,74,0.16)] md:rounded-b-[1.75rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home', 'home');
            }}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
          >
            <div className="relative flex items-center justify-center pt-1.5">
              <svg
                className="w-5 h-5 text-amber-400 absolute -top-1.5 left-1.5 drop-shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
              </svg>
              <div className="flex items-baseline font-black font-display text-2xl sm:text-3xl tracking-tighter leading-none">
                <span className="text-[#0B57D0]">S</span>
                <span className="text-[#EAB308] -ml-0.5">P</span>
              </div>
            </div>
            <span className="font-display font-black text-base sm:text-xl tracking-tight text-[#071A4A] uppercase whitespace-nowrap">
              FAST SERVICES
            </span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#1E293B]" aria-label="Main navigation">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'about', label: 'About Us' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'contact', label: 'Contact Us' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id, item.id);
                }}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B358D] ${
                  activeNav === item.id ? 'text-[#0B358D] font-bold' : ''
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-[#EAB308] rounded-full transition-transform duration-200 origin-left ${
                    activeNav === item.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary CTA (Desktop) / Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact', 'contact')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl btn-gold-premium text-[#071A4A] font-display font-extrabold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-[#071A4A] text-white hover:bg-[#0B2B78] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Services' },
              { id: 'about', label: 'About Us' },
              { id: 'why-us', label: 'Why Choose Us' },
              { id: 'gallery', label: 'Visiting Card Gallery' },
              { id: 'contact', label: 'Contact Us' }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id, item.id);
                }}
                className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0B1A3C] hover:bg-blue-50 hover:text-[#0B358D]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenWhatsApp('Hello SP Fast Services, I want to inquire about your services.');
              }}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-[#16A34A] text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp</span>
            </button>
          </div>
        )}
      </header>

      {/* ROYAL NAVY HERO SECTION */}
      <section id="home" className="hero-navy-surface text-white relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="hero-subtle-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[440px] h-[440px] bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Core Proposition */}
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-amber-300 tracking-wide">
                <span className="w-7 h-0.5 bg-gradient-to-r from-amber-300 to-amber-500 rounded-full" aria-hidden="true" />
                <span>Welcome to SP Fast Services</span>
              </div>

              <h1
                className="font-display font-black tracking-tight text-white leading-[1.08] max-w-xl mx-auto lg:mx-0"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', textWrap: 'balance' }}
              >
                Your Work...{' '}
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FEF08A] via-[#FACC15] to-[#F59E0B]">
                  Our Priority
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-amber-400"
                    viewBox="0 0 240 16"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 12C65 3 160 14 237 5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <div className="space-y-2.5 pt-1">
                <p className="text-lg sm:text-xl font-semibold text-slate-100">
                  Digital &amp; Online Services at Your Fingertips
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm text-amber-200/90 font-medium">
                  <span>All Online Services Under One Roof</span>
                  <span aria-hidden="true">·</span>
                  <span>Pan India Service</span>
                  <span aria-hidden="true">·</span>
                  <span>24–48 Hr Turnaround</span>
                </div>
              </div>

              {/* Primary CTA + Secondary Card Preview */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('services', 'services')}
                  className="px-6 py-3.5 rounded-xl btn-gold-premium text-[#071A4A] font-display font-extrabold text-sm sm:text-base flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowCardModal(true)}
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/25 text-white font-semibold text-sm transition-colors flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-amber-300" />
                  <span>View Visiting Card</span>
                </button>
              </div>
            </div>

            {/* Right Column: Executive Framed Laptop Workspace Visual */}
            <div className="lg:col-span-6 relative">
              <div className="p-2 rounded-[1.75rem] bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.65)]">
                <div className="relative rounded-[1.25rem] overflow-hidden border border-amber-400/40 bg-[#041133]">
                  <img
                    src={heroLaptopFast}
                    alt="SP Fast Services digital workspace portal on laptop"
                    width={920}
                    height={517}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full h-auto object-cover block"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041133]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-4">
                    <span className="font-brush text-2xl sm:text-3xl text-amber-300 drop-shadow-md">
                      Grow Your Business With Us
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleOpenWhatsApp('Hello SP Fast Services, I want to inquire about your online services.')
                      }
                      className="px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs flex items-center gap-1.5 shadow-lg whitespace-nowrap cursor-pointer transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>Instant Chat</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Curve Divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg
            className="relative block w-full h-8 sm:h-12 text-[#F4F7FC]"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,40 C320,120 880,120 1200,40 L1200,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* OUR SERVICES — CRISP WHITE CARDS GRID */}
      <section id="services" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F4F7FC]">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Ribbon Header */}
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-4">
              <div className="hidden sm:flex flex-col gap-1 items-end w-20" aria-hidden="true">
                <span className="h-0.5 w-16 bg-amber-400 rounded-full" />
                <span className="h-0.5 w-10 bg-amber-500 rounded-full" />
              </div>
              <div className="ribbon-navy-badge px-10 py-2.5 shadow-lg">
                <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                  Our <span className="text-[#FACC15]">Services</span>
                </h2>
              </div>
              <div className="hidden sm:flex flex-col gap-1 items-start w-20" aria-hidden="true">
                <span className="h-0.5 w-16 bg-amber-400 rounded-full" />
                <span className="h-0.5 w-10 bg-amber-500 rounded-full" />
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
              Select any service below to view included deliverables and start a pre-filled WhatsApp inquiry in one click.
            </p>
          </div>

          {/* Filter Bar & Quick Search */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-xs">
              {[
                { id: 'all', label: 'All Services (15)' },
                { id: 'web', label: 'Web & Digital' },
                { id: 'print', label: 'Printing & Design' },
                { id: 'gov', label: 'Tax & Govt' },
                { id: 'wedding', label: 'Wedding Links' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === tab.id
                      ? 'bg-[#071A4A] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#071A4A] hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search GST, PAN, Digital Card, Wedding..."
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-[#0B1A3C] placeholder-slate-400 focus:outline-none focus:border-[#0B358D] shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* White Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveServiceModal(service)}
                className="service-card-white rounded-2xl p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer group w-full"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-xl ${service.iconAccent} group-hover:bg-[#071A4A] group-hover:text-[#FACC15] flex items-center justify-center shrink-0 transition-colors duration-200`}
                  >
                    {service.icon}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="font-display font-bold text-base text-[#0B1A3C] leading-snug group-hover:text-[#0B358D] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {service.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] pt-0.5">
                      {service.hindi && (
                        <>
                          <span className="font-semibold text-[#0B358D]">{service.hindi}</span>
                          <span className="text-slate-300" aria-hidden="true">·</span>
                        </>
                      )}
                      <span className="font-medium text-slate-500 tabular-nums">{service.turnaround}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B45309] pt-1">
                      <span>Know More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#0B358D] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <Search className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-[#0B1A3C]">
                No services found for "{searchQuery}"
              </h3>
              <p className="text-sm text-slate-600">
                Try searching for GST, PAN Card, Wedding, Visiting Card, or Printing.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 bg-[#071A4A] hover:bg-[#0B2B78] text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Show All Services
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE US + ABOUT SP FAST SERVICES (Royal Navy & Gold Split Showcase) */}
      <section id="about" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#F4F7FC]">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Why Choose SP Fast Services Bar */}
          <div
            id="why-us"
            className="rounded-3xl overflow-hidden shadow-[0_20px_50px_-16px_rgba(7,26,74,0.3)] border border-blue-900/20 grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Navy 4-Pillar Strip */}
            <div className="lg:col-span-9 hero-navy-surface p-6 sm:p-9 text-white flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <h2 className="font-display font-black text-xl sm:text-2xl tracking-tight">
                  Why Choose <span className="text-[#FACC15]">SP Fast Services?</span>
                </h2>
                <span className="text-xs text-amber-200/90 font-medium">Fast · Reliable · Secure</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:divide-x sm:divide-white/10">
                <div className="flex flex-col items-start gap-2 sm:pr-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/25 text-[#FACC15] flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="font-display font-bold text-sm text-white">Fast Delivery</div>
                  <div className="text-xs text-slate-300 leading-relaxed">Same-day &amp; 24–48 hr turnaround</div>
                </div>

                <div className="flex flex-col items-start gap-2 sm:px-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/25 text-[#FACC15] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="font-display font-bold text-sm text-white">Trusted Service</div>
                  <div className="text-xs text-slate-300 leading-relaxed">100% confidential &amp; accurate filing</div>
                </div>

                <div className="flex flex-col items-start gap-2 sm:px-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/25 text-[#FACC15] flex items-center justify-center">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div className="font-display font-bold text-sm text-white">Direct Support</div>
                  <div className="text-xs text-slate-300 leading-relaxed">Dedicated Call &amp; WhatsApp desk</div>
                </div>

                <div className="flex flex-col items-start gap-2 sm:pl-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/25 text-[#FACC15] flex items-center justify-center">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <div className="font-display font-bold text-sm text-white">Quality Work</div>
                  <div className="text-xs text-slate-300 leading-relaxed">Clean print &amp; digital standards</div>
                </div>
              </div>
            </div>

            {/* Right Gold Highlights Panel */}
            <div className="lg:col-span-3 gold-panel-gradient text-[#071A4A] p-6 sm:p-8 flex flex-col justify-center gap-4">
              <div className="flex items-center gap-3">
                <Users className="w-6 h-6 shrink-0" />
                <div>
                  <div className="font-display font-black text-xl leading-none tabular-nums">100%</div>
                  <div className="text-xs font-bold uppercase tracking-wide mt-0.5">Client Satisfaction</div>
                </div>
              </div>
              <div className="h-px bg-[#071A4A]/15" />
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 shrink-0" />
                <div>
                  <div className="font-display font-black text-xl leading-none tabular-nums">15+ Services</div>
                  <div className="text-xs font-bold uppercase tracking-wide mt-0.5">Under One Roof</div>
                </div>
              </div>
              <div className="h-px bg-[#071A4A]/15" />
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 shrink-0" />
                <div>
                  <div className="font-display font-black text-xl leading-none">Pan India</div>
                  <div className="text-xs font-bold uppercase tracking-wide mt-0.5">Online &amp; Courier Reach</div>
                </div>
              </div>
            </div>
          </div>

          {/* About SP Fast Services Split Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_14px_40px_-14px_rgba(7,26,74,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[260px] bg-[#061844] lg:border-r-4 lg:border-amber-400">
              <img
                src={aboutHandshakeFast}
                alt="Business partnership handshake representing SP Fast Services"
                width={800}
                height={450}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover block"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                About SP Fast Services
              </div>
              <h2
                className="font-display font-black text-2xl sm:text-3xl text-[#071A4A] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Building Your Digital Future with Speed &amp; Clarity
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                We provide a complete range of online and offline services with a professional approach, fast delivery, and dependable support. From setting up your business website, logo, and visiting cards to filing GST, TIN, TDS, and PAN applications, our goal is to keep your work effortless.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact', 'contact')}
                  className="px-5 py-2.5 rounded-xl btn-gold-premium text-[#071A4A] font-display font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="font-brush text-2xl text-[#0B358D]">
                  Thank You for Choosing Us
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISITING CARD GALLERY & 3-STEP WORKFLOW */}
      <section id="gallery" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive 3D Visiting Card Flip Showcase */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                  Visiting Card Gallery
                </div>
                <h2 className="font-display font-black text-2xl text-[#071A4A]">
                  Official Front &amp; Back Card
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setCardFlipSide(cardFlipSide === 'front' ? 'back' : 'front')}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#071A4A] hover:bg-[#0B2B78] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <RotateCw
                  className={`w-3.5 h-3.5 text-[#FACC15] transition-transform duration-500 ${
                    cardFlipSide === 'back' ? 'rotate-180' : ''
                  }`}
                />
                <span>{cardFlipSide === 'front' ? 'View Back' : 'View Front'}</span>
              </button>
            </div>

            {/* 3D Flip Container */}
            <div
              onClick={() => setShowCardModal(true)}
              className="relative cursor-pointer aspect-[16/10] w-full perspective-1000 group"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setShowCardModal(true);
                }
              }}
              aria-label="Open high-resolution visiting card preview"
            >
              <div
                className={`relative w-full h-full transition-transform duration-500 ease-out transform-style-3d ${
                  cardFlipSide === 'back' ? 'rotate-y-180' : ''
                }`}
              >
                <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border border-slate-200/90 ring-1 ring-[#071A4A]/5 bg-[#041442] backface-hidden shadow-[0_18px_40px_-14px_rgba(7,26,74,0.28)] group-hover:shadow-[0_22px_48px_-12px_rgba(7,26,74,0.35)] transition-shadow duration-300">
                  <img
                    src={cardFrontFast}
                    alt="SP Fast Services Visiting Card Front"
                    width={680}
                    height={425}
                    loading="eager"
                    decoding="sync"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                    <div className="flex items-center justify-between w-full text-white text-xs font-bold">
                      <span>Front Side · Click to Zoom HD</span>
                      <Eye className="w-4 h-4 text-[#FACC15]" />
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden border-2 border-amber-400/90 bg-[#041442] backface-hidden rotate-y-180 shadow-[0_18px_40px_-14px_rgba(7,26,74,0.28)]">
                  <img
                    src={cardBackFast}
                    alt="SP Fast Services Visiting Card Back"
                    width={680}
                    height={382}
                    loading="eager"
                    decoding="sync"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                    <div className="flex items-center justify-between w-full text-white text-xs font-bold">
                      <span>Back Side · Click to Zoom HD</span>
                      <Eye className="w-4 h-4 text-[#FACC15]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 3-Step Workflow */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Simple Process
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A4A]">
                How We Get Your Work Done
              </h2>
              <p className="text-sm text-slate-600">
                Complete your documentation or design order in three clear steps without standing in queues.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Choose Your Service & Connect',
                  desc: 'Pick any service card or call 7089900654 on WhatsApp to share your basic requirements.'
                },
                {
                  step: '02',
                  title: 'Quick Verification & Design Draft',
                  desc: 'We verify your documents or share design proofs directly on WhatsApp for your approval.'
                },
                {
                  step: '03',
                  title: 'Fast Digital or Courier Delivery',
                  desc: 'Receive your website, wedding link, or tax certificate online, or printed cards shipped anywhere in India.'
                }
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-4 sm:p-5 rounded-2xl bg-[#F4F7FC] border border-slate-200/90 hover:border-blue-200 hover:bg-white hover:shadow-[0_10px_26px_-12px_rgba(7,26,74,0.14)] transition-all duration-200 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#071A4A] text-[#FACC15] font-display font-black text-sm flex items-center justify-center shrink-0 tabular-nums shadow-sm ring-1 ring-amber-400/20">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-[#0B1A3C]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LET'S GROW TOGETHER CTA BANNER */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-[#F4F7FC]">
        <div className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-[0_20px_48px_-14px_rgba(7,26,74,0.35)] hero-navy-surface text-white p-6 sm:p-9 flex flex-col lg:flex-row items-center justify-between gap-6 border border-blue-900/50">
          <div className="absolute inset-0 hero-subtle-grid pointer-events-none opacity-80" aria-hidden="true" />

          <div className="relative flex items-center gap-4 sm:gap-5 text-center sm:text-left flex-col sm:flex-row">
            <div className="p-1.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-amber-400/35 shrink-0 shadow-lg">
              <img
                src={ctaMegaphoneFast}
                alt="Announcement megaphone"
                width={84}
                height={84}
                loading="eager"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover block"
              />
            </div>
            <div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
                Let&apos;s <span className="text-[#FACC15]">Grow Together!</span>
              </h2>
              <p className="text-sm text-slate-200 mt-1 max-w-xl">
                Get in touch for any online service, design, printing, or tax compliance query.
              </p>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleOpenWhatsApp('Hello SP Fast Services, I want to discuss my service requirements.')
              }
              className="px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-extrabold text-sm shadow-lg flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:+91${PHONE_NUMBER}`}
              className="px-5 py-3.5 rounded-xl btn-gold-premium text-[#071A4A] font-display font-extrabold text-sm flex items-center gap-2 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>{PHONE_NUMBER}</span>
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT DESK & WHATSAPP INQUIRY FORM */}
      <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F4F7FC]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
                Direct Contact Desk
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A4A]">
                Connect Instantly
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reach out directly via phone, WhatsApp, or email for quick quotations and document checklists.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_22px_-12px_rgba(7,26,74,0.1)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold">Call &amp; WhatsApp</div>
                    <div className="font-mono text-base font-bold text-[#071A4A] tabular-nums">{PHONE_NUMBER}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(PHONE_NUMBER, 'phone number')}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer transition-colors"
                    title="Copy Phone Number"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <a
                    href={`tel:+91${PHONE_NUMBER}`}
                    className="px-3.5 py-2 rounded-lg bg-[#071A4A] text-white font-bold text-xs hover:bg-[#0B2B78] transition-colors"
                  >
                    Call
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_22px_-12px_rgba(7,26,74,0.1)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0B358D] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 font-semibold">Official Email</div>
                    <div className="font-mono text-xs sm:text-sm font-bold text-[#071A4A] truncate">
                      {EMAIL_ADDRESS}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(EMAIL_ADDRESS, 'email address')}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 shrink-0 cursor-pointer transition-colors"
                  title="Copy Email Address"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-[0_8px_22px_-12px_rgba(7,26,74,0.1)] flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-amber-50 text-[#B45309] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-semibold">Service Reach</div>
                  <div className="text-sm font-bold text-[#071A4A]">All 28 States &amp; UTs (Pan India)</div>
                  <div className="text-xs text-slate-600">Digital delivery on WhatsApp/Email + Courier prints</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-[0_16px_44px_-16px_rgba(7,26,74,0.14)]">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black font-display text-[#071A4A]">
                  Send Instant WhatsApp Request
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Enter your details below to send a formatted service request directly to our WhatsApp desk.
                </p>
              </div>

              <form onSubmit={handleCustomFormSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-bold text-[#0B1A3C] mb-1.5">
                      Your Full Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      required
                      className="w-full px-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-[#0B1A3C] placeholder-slate-400 focus:outline-none focus:border-[#0B358D] focus:ring-2 focus:ring-[#0B358D]/15 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-xs font-bold text-[#0B1A3C] mb-1.5">
                      Your WhatsApp / Phone Number
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={customPhone}
                      onChange={(e) => setCustomPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      required
                      className="w-full px-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-[#0B1A3C] placeholder-slate-400 focus:outline-none focus:border-[#0B358D] focus:ring-2 focus:ring-[#0B358D]/15 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-service" className="block text-xs font-bold text-[#0B1A3C] mb-1.5">
                    Select Required Service
                  </label>
                  <select
                    id="quote-service"
                    value={customService}
                    onChange={(e) => setCustomService(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-[#0B1A3C] focus:outline-none focus:border-[#0B358D] focus:ring-2 focus:ring-[#0B358D]/15 focus:bg-white transition-all"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title} {s.hindi ? `(${s.hindi})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="quote-notes" className="block text-xs font-bold text-[#0B1A3C] mb-1.5">
                    Requirement Details (Optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="e.g. Need GST registration for new firm, or 1000 matte visiting cards..."
                    className="w-full px-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-xl text-sm text-[#0B1A3C] placeholder-slate-400 focus:outline-none focus:border-[#0B358D] focus:ring-2 focus:ring-[#0B358D]/15 focus:bg-white transition-all"
                  />
                </div>

                {formError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                    {formError}
                  </div>
                )}

                {formSent && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>Inquiry formatted and opened in WhatsApp!</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-extrabold text-sm sm:text-base shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via WhatsApp ({PHONE_NUMBER})</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[#B45309]">
              Clear &amp; Transparent
            </div>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#071A4A]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#071A4A] hover:text-[#0B358D] cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      openFaqIndex === idx ? 'rotate-180 text-[#0B358D]' : ''
                    }`}
                  />
                </button>
                {openFaqIndex === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/80">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK NAVY FOOTER */}
      <footer className="bg-[#040D24] text-slate-300 py-10 px-4 sm:px-6 lg:px-8 text-xs">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-blue-900/50">
            <div className="flex items-center gap-3">
              <div className="flex items-baseline font-black font-display text-2xl">
                <span className="text-sky-400">S</span>
                <span className="text-[#FACC15]">P</span>
              </div>
              <div>
                <div className="font-display font-black text-white text-sm uppercase">
                  FAST SERVICES
                </div>
                <div className="text-[11px] text-amber-300 font-semibold">
                  Your Work Our Priority · Pan India Service
                </div>
              </div>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-5 text-slate-300 font-medium">
              <a href="#home" className="hover:text-amber-300 transition-colors">Home</a>
              <a href="#services" className="hover:text-amber-300 transition-colors">Our Services</a>
              <a href="#about" className="hover:text-amber-300 transition-colors">About Us</a>
              <a href="#gallery" className="hover:text-amber-300 transition-colors">Gallery</a>
              <a href="#contact" className="hover:text-amber-300 transition-colors">Contact Us</a>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={`tel:+91${PHONE_NUMBER}`}
                className="hover:text-amber-300 flex items-center gap-1.5 font-mono font-bold tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{PHONE_NUMBER}</span>
              </a>
              <span className="text-blue-800" aria-hidden="true">|</span>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="hover:text-amber-300 flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{EMAIL_ADDRESS}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-[11px]">
            <div>© {new Date().getFullYear()} SP Fast Services. All Rights Reserved.</div>
            <div>SP Fast Services Always With You · Digital &amp; Online Services</div>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM NAVIGATION BAR (Compact, <= 10% viewport height) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#05112E] border-t border-blue-800/80 px-2 py-1.5 flex items-center justify-around shadow-2xl"
        aria-label="Mobile navigation"
      >
        {[
          { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
          { id: 'services', label: 'Services', icon: <LayoutGrid className="w-4 h-4" /> },
          { id: 'about', label: 'About Us', icon: <Info className="w-4 h-4" /> },
          { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" /> },
          { id: 'contact', label: 'Contact', icon: <Phone className="w-4 h-4" /> }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToSection(item.id, item.id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-semibold cursor-pointer ${
              activeNav === item.id ? 'text-[#FACC15]' : 'text-slate-300'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* FLOATING WHATSAPP LAUNCHER */}
      <div className="fixed bottom-16 md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end">
        {isChatWidgetOpen && (
          <div className="mb-3 w-72 sm:w-80 bg-white border border-slate-200 rounded-2xl p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#16A34A] flex items-center justify-center text-white">
                  <MessageCircle className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#071A4A]">SP Fast Services</div>
                  <div className="text-[11px] text-[#16A34A] font-semibold">WhatsApp Help Desk</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsChatWidgetOpen(false)}
                className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                aria-label="Close WhatsApp widget"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Select a topic below to open a pre-filled WhatsApp message:
            </p>

            <div className="space-y-1.5">
              {[
                'Website Designing & Development',
                'Visiting Cards Printing',
                'Digital Cards',
                'GST Registration',
                'Pan Card Services',
                'Wedding Invitation Links'
              ].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    handleOpenWhatsApp(`Hello SP Fast Services, I want to inquire about ${s}.`);
                    setIsChatWidgetOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl bg-[#F4F7FC] hover:bg-blue-50 text-xs font-semibold text-[#0B1A3C] flex items-center justify-between border border-slate-200 cursor-pointer"
                >
                  <span>{s}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#0B358D]" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                handleOpenWhatsApp('Hello SP Fast Services, I have a question about your services.');
                setIsChatWidgetOpen(false);
              }}
              className="w-full py-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-xs rounded-xl shadow-sm text-center cursor-pointer"
            >
              Start General WhatsApp Chat
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsChatWidgetOpen(!isChatWidgetOpen)}
          aria-label="Open WhatsApp chat menu"
          className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center shadow-xl transition-transform duration-150 hover:scale-105 cursor-pointer"
        >
          <MessageCircle className="w-6 h-6 md:w-7 md:h-7 fill-current" />
        </button>
      </div>

      {/* SERVICE DETAILS MODAL */}
      {activeServiceModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041133]/75 backdrop-blur-xs"
          onClick={() => setActiveServiceModal(null)}
        >
          <div
            className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-xl ${activeServiceModal.iconAccent} flex items-center justify-center shrink-0`}>
                  {activeServiceModal.icon}
                </div>
                <div>
                  <h3 className="font-display font-black text-xl text-[#071A4A] leading-tight">
                    {activeServiceModal.title}
                  </h3>
                  {activeServiceModal.hindi && (
                    <div className="text-xs font-bold text-[#0B358D] mt-0.5">
                      {activeServiceModal.hindi}
                    </div>
                  )}
                  <p className="text-xs text-slate-600 mt-0.5">{activeServiceModal.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-[#F4F7FC] border border-slate-200 text-xs">
              <Clock className="w-4 h-4 text-[#B45309] shrink-0" />
              <span className="text-slate-600 font-medium">Estimated Delivery:</span>
              <span className="text-[#071A4A] font-bold">{activeServiceModal.turnaround}</span>
            </div>

            <div className="space-y-2.5 bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200">
              <div className="text-xs font-bold text-[#0B358D] uppercase tracking-wider">
                Included Deliverables
              </div>
              <ul className="space-y-2">
                {activeServiceModal.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0B1A3C]">
                    <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  handleOpenWhatsApp(activeServiceModal.defaultMessage);
                  setActiveServiceModal(null);
                }}
                className="w-full py-3.5 px-5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-extrabold text-sm sm:text-base shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Inquire on WhatsApp Now</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:+91${PHONE_NUMBER}`}
                  className="py-2.5 px-4 rounded-xl bg-[#071A4A] hover:bg-[#0B2B78] text-center text-xs font-bold text-white flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-[#FACC15] fill-current" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(activeServiceModal.defaultMessage, 'inquiry text')}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-center text-xs font-bold text-[#0B1A3C] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Message</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HIGH-RESOLUTION VISITING CARD MODAL */}
      {showCardModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041133]/85 backdrop-blur-xs"
          onClick={() => setShowCardModal(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-black font-display text-[#071A4A]">
                  SP Fast Services — Official Visiting Card
                </h3>
                <p className="text-xs text-slate-500">
                  High-resolution Front &amp; Back card views
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCardModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                aria-label="Close card preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#071A4A]">
                  <span>Front Side: Brand &amp; Contacts</span>
                  <span className="text-slate-500 text-[11px]">{PHONE_NUMBER} · Pan India</span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-[#041442]">
                  <img
                    src="/assets/aistudio/card_front_hd.webp"
                    alt="SP Fast Services Card Front"
                    className="w-full h-auto object-contain"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      if (e.currentTarget.src !== cardFrontFast) {
                        e.currentTarget.src = cardFrontFast;
                      }
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-[#071A4A]">
                  <span>Back Side: Services Grid</span>
                  <span className="text-slate-500 text-[11px]">Online Services Directory</span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-[#041442]">
                  <img
                    src="/assets/aistudio/card_back_hd.webp"
                    alt="SP Fast Services Card Back"
                    className="w-full h-auto object-contain"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      if (e.currentTarget.src !== cardBackFast) {
                        e.currentTarget.src = cardBackFast;
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowCardModal(false)}
                className="px-6 py-2.5 rounded-xl bg-[#071A4A] text-white font-bold text-xs hover:bg-[#0B2B78] cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#071A4A] text-white border border-amber-400/50 font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4 text-[#FACC15]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
