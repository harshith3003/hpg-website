'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  Building2,
  Trees,
  Waves,
  Zap,
  Route,
  Factory,
  Landmark,
  ChevronRight,
  Download,
  CalendarDays,
  CircleDollarSign,
  CheckCircle2,
  Star,
} from 'lucide-react';

type Highlight = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
};

type FAQ = {
  q: string;
  a: string;
};

type GalleryItem = {
  title: string;
  image: string;
};

const highlights: Highlight[] = [
  { icon: ShieldCheck, title: 'DTCP & RERA Approved' },
  { icon: Building2, title: 'Gated Community' },
  { icon: Route, title: "30' & 40' Wide Tar Roads" },
  { icon: Waves, title: 'Water Connection' },
  { icon: Zap, title: '3 Phase Power Supply' },
  { icon: Building2, title: 'CC Drains' },
  { icon: Trees, title: 'Open Spaces & Landscaping' },
  { icon: ShieldCheck, title: '3 Years Free Maintenance' },
  { icon: Factory, title: 'Emerging Industrial Corridor' },
  { icon: Route, title: 'Highway Connectivity' },
  { icon: Landmark, title: 'Ready to Build Villa Plots' },
  { icon: CircleDollarSign, title: 'Strong Investment Potential' },
];

const stats = [
  { label: 'Strategic Corridor', value: 'Kanakammachatram' },
  { label: 'Project Positioning', value: 'Investment Focused' },
  { label: 'Road Access', value: '12M / 9M Internal Roads' },
  { label: 'Location', value: 'Near Nagari Belt' },
];

const faqs: FAQ[] = [
  {
    q: 'Is this project suitable mainly for investment?',
    a: 'Yes. Hari Prakash Gardens is positioned as a strategic land investment opportunity because of its location near the Kanakammachatram industrial growth belt and connectivity toward Nagari, Tiruttani, Tiruvallur and Chennai-side development corridors.',
  },
  {
    q: 'Is the project approved?',
    a: 'The brochure highlights DTCP and RERA approval. You can also add the exact approval numbers and supporting documents in this section for stronger buyer confidence.',
  },
  {
    q: 'Can buyers check plot availability?',
    a: 'Yes. This website is structured to display layout, status legend, and a plot availability section. Exact live statuses can be updated from your backend or manually.',
  },
  {
    q: 'How can a customer enquire?',
    a: 'Visitors can call, WhatsApp, request a brochure, or submit the enquiry form for a callback or site visit.',
  },
];

const gallery: GalleryItem[] = [
  { title: 'Project Branding', image: '/hpg-cover.jpg' },
  { title: 'Master Layout', image: '/hpg-layout.jpg' },
  { title: 'Route Map', image: '/hpg-route-map.jpg' },
];

export default function Home() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const whatsappLink = useMemo(() => {
    const text = encodeURIComponent(
      'Hello, I am interested in Hari Prakash Gardens. Please share details.'
    );
    return `https://wa.me/919515570654?text=${text}`;
  }, []);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-[#0f0f0d] text-white">
      <header className="sticky top-0 z-50 border-b border-yellow-700/20 bg-[#0f0f0d]/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold tracking-[0.2em] text-yellow-400">
              HPG
            </h1>
            <p className="text-sm text-zinc-300">Hari Prakash Gardens</p>
          </div>

          <nav className="hidden gap-6 text-sm text-zinc-300 md:flex">
            <a href="#about" className="hover:text-yellow-400">
              About
            </a>
            <a href="#highlights" className="hover:text-yellow-400">
              Highlights
            </a>
            <a href="#location" className="hover:text-yellow-400">
              Location
            </a>
            <a href="#layout" className="hover:text-yellow-400">
              Layout
            </a>
            <a href="#contact" className="hover:text-yellow-400">
              Contact
            </a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl bg-yellow-500 px-4 py-2 font-medium text-black transition hover:bg-yellow-400"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-yellow-700/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(234,179,8,0.12),transparent_20%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-4 w-fit rounded-full border border-yellow-500/40 bg-yellow-500/10 px-4 py-1 text-sm text-yellow-300">
              Strategic Land Investment Opportunity
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl"
            >
              Hari Prakash Gardens
            </motion.h2>

            <p className="mt-4 max-w-xl text-lg text-zinc-300">
              Premium plotted development focused on investment value near{' '}
              <span className="text-yellow-400">
                Kanakammachatram industrial growth corridor
              </span>
              , with strategic access toward Nagari, Tiruttani, Tiruvallur, and
              the Chennai-side development belt.
            </p>

            <div className="mt-5 flex items-center gap-2 text-zinc-300">
              <MapPin className="h-5 w-5 text-yellow-400" />
              <span>Kanakammachatram region • 13.209537, 79.753113</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#layout"
                className="rounded-2xl bg-yellow-500 px-6 py-3 font-medium text-black transition hover:bg-yellow-400"
              >
                View Layout
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-yellow-500/40 px-6 py-3 text-yellow-300 transition hover:bg-yellow-500/10"
              >
                Book Site Visit
              </a>
              <a
                href="#brochure"
                className="rounded-2xl border border-zinc-700 px-6 py-3 text-white transition hover:bg-zinc-800"
              >
                Get Brochure
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-[2rem] border border-yellow-700/20 bg-gradient-to-br from-[#1b1a17] to-[#11110f] p-4 shadow-2xl"
          >
            <div className="rounded-[1.5rem] border border-yellow-700/20 bg-[#171612] p-4">
              <img
                src="/hpg-layout.jpg"
                alt="Hari Prakash Gardens layout"
                className="h-[420px] w-full rounded-[1.25rem] object-cover"
              />

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-yellow-700/20 bg-black/20 p-4"
                  >
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-8 text-white">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
              About the Project
            </p>
            <h3 className="text-3xl font-semibold">
              Positioned for appreciation, not just occupation
            </h3>
            <p className="mt-4 leading-8 text-zinc-300">
              Hari Prakash Gardens is best presented as a strategic plotted land
              investment near the Kanakammachatram growth region. Rather than
              focusing only on residential living, this project stands out
              because of its corridor advantage, future development potential,
              and access to industrial and highway-linked zones.
            </p>
            <p className="mt-4 leading-8 text-zinc-300">
              The surrounding belt has increasing relevance for logistics
              movement, workforce expansion, industrial spillover, and land
              value appreciation. That makes this a strong choice for buyers
              looking at future-oriented land acquisition in an emerging zone.
            </p>
          </div>

          <div className="rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-8 text-white">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
              Why Invest Here
            </p>
            <div className="space-y-4">
              {[
                'Near an emerging industrial and logistics influence zone',
                'Connectivity toward Nagari, Tiruttani, Tiruvallur and Chennai corridor',
                'Infrastructure-led appreciation potential',
                'Early-stage plotted investment with scope for long-term growth',
                'Premium project identity with layout, parks, and broad-road access',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400" />
                  <p className="text-zinc-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="highlights"
        className="border-y border-yellow-700/20 bg-[#13120f] px-6 py-16"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
            Project Highlights
          </p>
          <h3 className="max-w-3xl text-3xl font-semibold">
            Infrastructure-backed features that improve both credibility and
            investment appeal
          </h3>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} whileHover={{ y: -4 }}>
                  <div className="h-full rounded-[1.75rem] border border-yellow-700/20 bg-[#171612] p-6 text-white">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-500/10 text-yellow-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className="font-medium leading-7 text-zinc-100">
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="location" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
              Location Advantage
            </p>
            <h3 className="text-3xl font-semibold">
              Closer to growth corridors than typical plotted sites
            </h3>
            <p className="mt-4 leading-8 text-zinc-300">
              The project lies around the Kanakammachatram belt and gains
              relevance from regional movement toward industrial and
              connectivity-driven growth. This makes the site appealing for
              buyers who value long-term appreciation, access, and land
              positioning over purely lifestyle-led marketing.
            </p>

            <div className="mt-6 space-y-4">
              {[
                'Kanakammachatram growth belt advantage',
                'Access toward Nagari and Thiruttani side routes',
                'Connectivity influence toward Tiruvallur and Chennai development side',
                'Industrial corridor narrative strengthens investment value',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-yellow-400" />
                  <p className="text-zinc-300">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Tirupati – approx. 1 hr 45 min',
                'Chittoor – approx. 1 hr 45 min',
                'Thiruttani – around 15 min belt reference',
                'Chennai side – roughly 1 hour corridor reference',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-yellow-700/20 bg-[#171612] p-4 text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-4 text-white">
            <iframe
              title="Hari Prakash Gardens Location"
              src="https://maps.google.com/maps?q=13.209537,79.753113&z=15&output=embed"
              className="h-[460px] w-full rounded-[1.5rem]"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-yellow-700/20 bg-[#13120f] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
            Industrial & Investment Narrative
          </p>
          <h3 className="max-w-4xl text-3xl font-semibold">
            This website should speak to investors first
          </h3>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Industrial Spillover Potential',
                text: 'Projects near growing industrial influence zones often benefit from improved land visibility, workforce movement, and future demand for nearby plotted assets.',
              },
              {
                title: 'Connectivity-Led Appreciation',
                text: 'Road access and corridor connectivity toward larger economic belts generally improve investor confidence and strengthen perceived long-term value.',
              },
              {
                title: 'Early Positioning Advantage',
                text: 'Entering before a corridor matures can be attractive for buyers looking for appreciation rather than immediate built occupancy.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-[1.75rem] border border-yellow-700/20 bg-[#171612] p-6 text-white"
              >
                <h4 className="text-xl font-semibold text-yellow-300">
                  {item.title}
                </h4>
                <p className="mt-3 leading-8 text-zinc-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="layout" className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
              Master Layout
            </p>
            <h3 className="text-3xl font-semibold">
              Interactive layout section ready for plot availability integration
            </h3>
          </div>

          <div className="flex gap-2 text-sm">
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">
              Available
            </span>
            <span className="rounded-full bg-red-500/10 px-3 py-1 text-red-300">
              Sold
            </span>
            <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-yellow-200">
              Reserved
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="overflow-hidden rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-4 text-white">
            <img
              src="/hpg-layout.jpg"
              alt="Master layout"
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
          </div>

          <div className="rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-8 text-white">
            <h4 className="text-xl font-semibold">Suggested advanced features</h4>
            <div className="mt-5 space-y-4">
              {[
                'Clickable plots with plot number, size, and status',
                'Filtered plot availability table',
                'Corner plot / premium plot highlighting',
                'Instant enquiry from each selected plot',
                'Admin-controlled status updates for sold and available plots',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <Star className="mt-1 h-4 w-4 shrink-0 text-yellow-400" />
                  <p className="text-zinc-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
          Gallery
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {gallery.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-4 text-white"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full rounded-[1.5rem] object-cover"
              />
              <p className="mt-4 text-lg font-medium">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="brochure"
        className="border-y border-yellow-700/20 bg-[#13120f] px-6 py-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-8 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
              Brochure
            </p>
            <h3 className="text-3xl font-semibold">
              Share the full brochure with one click
            </h3>
            <p className="mt-3 max-w-2xl text-zinc-300">
              Buyers can instantly download project details, layout, route map,
              and highlights.
            </p>
          </div>

          <a
            href="/hpg-brochure.pdf"
            download
            className="inline-flex items-center rounded-2xl bg-yellow-500 px-6 py-3 font-medium text-black transition hover:bg-yellow-400"
          >
            <Download className="mr-2 h-4 w-4" />
            Download Brochure
          </a>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-8 text-white">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
              Contact
            </p>
            <h3 className="text-3xl font-semibold">
              Turn visitors into real enquiries
            </h3>

            <div className="mt-6 space-y-5 text-zinc-300">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-yellow-400" />
                <div>
                  <p className="font-medium text-white">Call Us</p>
                  <p>+91 98492 84824</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-1 h-5 w-5 text-yellow-400" />
                <div>
                  <p className="font-medium text-white">WhatsApp</p>
                  <p>+91 95155 70654</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-yellow-400" />
                <div>
                  <p className="font-medium text-white">Email</p>
                  <p>hariconptr@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-yellow-400" />
                <div>
                  <p className="font-medium text-white">Office Address</p>
                  <p>
                    D.No. 6-12, First Floor, Padmavathipuram, Tiruchanur Road,
                    Near 31 Pillar, Tirupati (R), Tirupati (Dist).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CalendarDays className="mt-1 h-5 w-5 text-yellow-400" />
                <div>
                  <p className="font-medium text-white">Site Visit</p>
                  <p>
                    Book a callback or a visit slot directly from the enquiry
                    form.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-yellow-700/20 bg-[#171612] p-8 text-white">
            <p className="mb-6 text-sm uppercase tracking-[0.2em] text-yellow-400">
              Enquiry Form
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <input
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Your name"
                className="rounded-2xl border border-zinc-700 bg-[#0f0f0d] px-4 py-3 text-white outline-none"
              />
              <input
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="Phone number"
                className="rounded-2xl border border-zinc-700 bg-[#0f0f0d] px-4 py-3 text-white outline-none"
              />
              <input
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="Email address"
                className="rounded-2xl border border-zinc-700 bg-[#0f0f0d] px-4 py-3 text-white outline-none md:col-span-2"
              />
              <textarea
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                placeholder="Tell us if you want brochure, pricing, or site visit"
                className="min-h-[140px] rounded-2xl border border-zinc-700 bg-[#0f0f0d] px-4 py-3 text-white outline-none md:col-span-2"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-yellow-500 px-6 py-3 font-medium text-black transition hover:bg-yellow-400">
                Submit Enquiry
              </button>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-yellow-500/40 px-6 py-3 text-yellow-300 transition hover:bg-yellow-500/10"
              >
                WhatsApp Instantly
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-yellow-400">
          FAQ
        </p>
        <div className="grid gap-4">
          {faqs.map((item) => (
            <div
              key={item.q}
              className="rounded-[1.5rem] border border-yellow-700/20 bg-[#171612] p-6 text-white"
            >
              <h4 className="text-lg font-semibold">{item.q}</h4>
              <p className="mt-3 leading-8 text-zinc-300">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-yellow-700/20 bg-[#0d0d0b] px-6 py-8 text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold tracking-[0.2em] text-yellow-400">
              HPG
            </p>
            <p className="mt-1">
              Hari Prakash Gardens — investment-led project website
            </p>
          </div>
          <p className="text-sm">Designed to look rich, classy, and business-ready.</p>
        </div>
      </footer>
    </div>
  );
}