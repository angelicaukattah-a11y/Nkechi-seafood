/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Phone, MapPin, MessageCircle, ShoppingBag, Leaf, Fish } from "lucide-react";

const COMPANY_NAME = "Mrs Nkechi Ukattah";
const PHONE_1 = "08064159146import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle, ShoppingBag, Leaf, Fish } from "lucide-react";

const COMPANY_NAME = "Mrs Nkechi Ukattah";
const PHONE_1 = "08064159146";
const PHONE_2 = "08029717034";
const WHATSAPP = "+234 802 971 7034";
const LOCATION = "Plaza opposite New Market, Borokiri, Port Harcourt, Rivers State";

export default function App() {
  const whatsappUrl = `https://wa.me/${WHATSAPP.replace(/\D/g, '')}`;

  return (
    <div className="min-h-screen bg-[#FFFBF0] font-sans text-slate-800 overflow-x-hidden relative">
      {/* Background Geometric Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FFD54F] opacity-10 -skew-x-12 transform translate-x-20 z-0"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-64 bg-[#0284C7] opacity-5 -skew-y-6 transform -translate-x-10 z-0"></div>

      {/* Top Navigation/Brand Bar */}
      <header className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 pt-12 pb-8 relative z-10">
        <div className="flex flex-col mb-6 md:mb-0 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600 mb-1">Premium Freshness</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 leading-none uppercase">
            {COMPANY_NAME}
          </h1>
        </div>
        <div className="text-right">
          <div className="inline-block bg-slate-900 text-white px-6 py-3 rounded-none -skew-x-12">
            <span className="block skew-x-12 font-bold text-lg uppercase">Market Direct</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative px-6 md:px-16 pb-16 z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.9] mb-8 uppercase italic border-l-8 border-amber-500 pl-6">
                Fresh <br /> <span className="text-amber-500">Choice</span>
              </h2>
              <p className="text-xl text-slate-600 max-w-md mb-8 leading-relaxed font-medium">
                Sourced daily from the coast and local farms. Quality you can trust, delivered with a smile to your doorstep.
              </p>

              <div className="flex flex-wrap gap-4">
                
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-600 text-white px-10 py-5 font-black uppercase tracking-widest text-sm hover:bg-green-700 transition-all shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
                >
                  Order on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>

          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="border-8 border-slate-900 shadow-[16px_16px_0px_0px_rgba(245,158,11,1)] overflow-hidden">
                {/* Place your hero image in the public folder and update the filename below */}
                <img
                  src="/hero-image.png"
                  alt={COMPANY_NAME}
                  className="w-full grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-slate-900 text-amber-400 p-6 font-black text-2xl uppercase skew-y-3">
                Top Quality
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <main className="px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch relative z-10 mb-24">
        {/* Seafood Section */}
        <section className="bg-[#075985] text-white p-10 flex flex-col justify-between border-b-8 border-r-8 border-slate-900 relative group overflow-hidden">
          <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
            <Fish size={200} />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter">Fresh Seafood</h2>
            <p className="text-blue-100 text-lg leading-relaxed opacity-90 mb-8 max-w-sm">
              Straight from the coast to Port Harcourt. Quality assured, cleaned, and preserved for peak taste.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xl font-bold italic">
                <span className="w-3 h-3 bg-amber-400 rounded-full"></span> Giant Prawns & Shrimps
              </li>
              <li className="flex items-center gap-3 text-xl font-bold italic">
                <span className="w-3 h-3 bg-amber-400 rounded-full"></span> Croaker & Catfish
              </li>
              <li className="flex items-center gap-3 text-xl font-bold italic">
                <span className="w-3 h-3 bg-amber-400 rounded-full"></span> Crabs & Calamari
              </li>
            </ul>
          </div>
          <div className="mt-12 h-48 border-4 border-white/20 overflow-hidden">
            {/* Place your seafood image in src/assets/images/ and update filename below */}
            <img
              src={require("./assets/images/seafood.png")}
              alt="Seafood"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </section>

        {/* Fruit Section */}
        <section className="bg-[#F59E0B] text-slate-900 p-10 flex flex-col justify-between border-b-8 border-r-8 border-slate-900 relative group overflow-hidden">
          <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
            <Leaf size={200} />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter text-amber-900">Natural Fruits</h2>
            <p className="text-amber-950 text-lg leading-relaxed opacity-90 mb-8 max-w-sm font-medium">
              Seasonal and exotic selections picked for ripeness and sweetness. Daily restocks for your health.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xl font-black uppercase">
                <span className="w-3 h-3 bg-slate-900"></span> Sweet Watermelons
              </li>
              <li className="flex items-center gap-3 text-xl font-black uppercase">
                <span className="w-3 h-3 bg-slate-900"></span> Ripe Pineapples
              </li>
              <li className="flex items-center gap-3 text-xl font-black uppercase">
                <span className="w-3 h-3 bg-slate-900"></span> Fresh Grapes
              </li>
            </ul>
          </div>
          <div className="mt-12 h-48 border-4 border-amber-900/20 overflow-hidden">
            {/* Place your fruits image in src/assets/images/ and update filename below */}
            <img
              src={require("./assets/images/fruits.png")}
              alt="Fruits"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </section>
      </main>

      {/* Footer / Contact Bar */}
      <footer className="bg-slate-900 text-white relative z-20">
        <div className="px-6 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between gap-12 max-w-7xl mx-auto">
          <div className="md:border-r border-slate-700 pr-0 md:pr-12 w-full md:w-auto">
            <p className="text-slate-400 uppercase text-[10px] font-bold tracking-widest mb-2">Find Us At</p>
            <p className="text-md leading-snug font-bold">
              {LOCATION.split(',').slice(0, 2).join(',')},<br />
              {LOCATION.split(',').slice(2).join(',')}
            </p>
          </div>

          <div className="md:border-r border-slate-700 px-0 md:px-12 w-full md:w-auto h-full flex flex-col justify-center">
            <p className="text-slate-400 uppercase text-[10px] font-bold tracking-widest mb-2">Contact Us</p>
            <div className="space-y-1">
              <p className="text-2xl font-black tracking-tighter tabular-nums text-white">{PHONE_1}</p>
              <p className="text-2xl font-black tracking-tighter tabular-nums text-white">{PHONE_2}</p>
            </div>
          </div>

          <div className="flex flex-col items-start w-full md:w-auto">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">WhatsApp Available</p>
            </div>
            
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-3xl font-black text-amber-400 tabular-nums hover:text-amber-300 transition-colors"
            >
              {WHATSAPP}
            </a>
          </div>
        </div>

        <div className="border-t border-slate-800 py-6 text-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">
          © 2026 {COMPANY_NAME}
        </div>
      </footer>
    </div>
  );
}";
const PHONE_2 = "08029717034";
const WHATSAPP = "+234 802 971 7034";
const LOCATION = "Plaza opposite New Market, Borokiri, Port Harcourt, Rivers State";

export default function App() {
  const whatsappUrl = `https://wa.me/${WHATSAPP.replace(/\D/g, '')}`;

  return (
    <div className="min-h-screen bg-[#FFFBF0] font-sans text-slate-800 overflow-x-hidden relative">
      {/* Background Geometric Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FFD54F] opacity-10 -skew-x-12 transform translate-x-20 z-0"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-64 bg-[#0284C7] opacity-5 -skew-y-6 transform -translate-x-10 z-0"></div>

      {/* Top Navigation/Brand Bar */}
      <header className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 pt-12 pb-8 relative z-10">
        <div className="flex flex-col mb-6 md:mb-0 text-center md:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600 mb-1">Premium Freshness</span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 leading-none uppercase">
            {COMPANY_NAME}
          </h1>
        </div>
        <div className="text-right">
          <div className="inline-block bg-slate-900 text-white px-6 py-3 rounded-none -skew-x-12">
            <span className="block skew-x-12 font-bold text-lg uppercase">Market Direct</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative px-6 md:px-16 pb-16 z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.9] mb-8 uppercase italic border-l-8 border-amber-500 pl-6">
                Fresh <br /> <span className="text-amber-500">Choice</span>
              </h2>
              <p className="text-xl text-slate-600 max-w-md mb-8 leading-relaxed font-medium">
                Sourced daily from the coast and local farms. Quality you can trust, delivered with a smile to your doorstep.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-600 text-white px-10 py-5 font-black uppercase tracking-widest text-sm hover:bg-green-700 transition-all shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
                >
                  Order on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>

          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="border-8 border-slate-900 shadow-[16px_16px_0px_0px_rgba(245,158,11,1)] overflow-hidden">
                <img
                  src="input_file_0.png"
                  alt={COMPANY_NAME}
                  className="w-full grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-slate-900 text-amber-400 p-6 font-black text-2xl uppercase skew-y-3">
                Top Quality
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <main className="px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch relative z-10 mb-24">
        {/* Seafood Section */}
        <section className="bg-[#075985] text-white p-10 flex flex-col justify-between border-b-8 border-r-8 border-slate-900 relative group overflow-hidden">
          <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
            <Fish size={200} />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter">Fresh Seafood</h2>
            <p className="text-blue-100 text-lg leading-relaxed opacity-90 mb-8 max-w-sm">
              Straight from the coast to Port Harcourt. Quality assured, cleaned, and preserved for peak taste.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xl font-bold italic">
                <span className="w-3 h-3 bg-amber-400 rounded-full"></span> Giant Prawns & Shrimps
              </li>
              <li className="flex items-center gap-3 text-xl font-bold italic">
                <span className="w-3 h-3 bg-amber-400 rounded-full"></span> Croaker & Catfish
              </li>
              <li className="flex items-center gap-3 text-xl font-bold italic">
                <span className="w-3 h-3 bg-amber-400 rounded-full"></span> Crabs & Calamari
              </li>
            </ul>
          </div>
          <div className="mt-12 h-48 border-4 border-white/20 overflow-hidden">
            <img
              src="/src/assets/images/fresh_seafood_display_1779111210518.png"
              alt="Seafood"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* Fruit Section */}
        <section className="bg-[#F59E0B] text-slate-900 p-10 flex flex-col justify-between border-b-8 border-r-8 border-slate-900 relative group overflow-hidden">
          <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
            <Leaf size={200} />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter text-amber-900">Natural Fruits</h2>
            <p className="text-amber-950 text-lg leading-relaxed opacity-90 mb-8 max-w-sm font-medium">
              Seasonal and exotic selections picked for ripeness and sweetness. Daily restocks for your health.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xl font-black uppercase">
                <span className="w-3 h-3 bg-slate-900"></span> Sweet Watermelons
              </li>
              <li className="flex items-center gap-3 text-xl font-black uppercase">
                <span className="w-3 h-3 bg-slate-900"></span> Ripe Pineapples
              </li>
              <li className="flex items-center gap-3 text-xl font-black uppercase">
                <span className="w-3 h-3 bg-slate-900"></span> Fresh Grapes
              </li>
            </ul>
          </div>
          <div className="mt-12 h-48 border-4 border-amber-900/20 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80"
              alt="Fruits"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>
      </main>

      {/* Footer / Contact Bar */}
      <footer className="bg-slate-900 text-white relative z-20">
        <div className="px-6 md:px-16 py-12 flex flex-col md:flex-row items-center justify-between gap-12 max-w-7xl mx-auto">
          <div className="md:border-r border-slate-700 pr-0 md:pr-12 w-full md:w-auto">
            <p className="text-slate-400 uppercase text-[10px] font-bold tracking-widest mb-2">Find Us At</p>
            <p className="text-md leading-snug font-bold">
              {LOCATION.split(',').slice(0, 2).join(',')},<br />
              {LOCATION.split(',').slice(2).join(',')}
            </p>
          </div>

          <div className="md:border-r border-slate-700 px-0 md:px-12 w-full md:w-auto h-full flex flex-col justify-center">
            <p className="text-slate-400 uppercase text-[10px] font-bold tracking-widest mb-2">Contact Us</p>
            <div className="space-y-1">
              <p className="text-2xl font-black tracking-tighter tabular-nums text-white">
                {PHONE_1}
              </p>
              <p className="text-2xl font-black tracking-tighter tabular-nums text-white">
                {PHONE_2}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start w-full md:w-auto">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">WhatsApp Available</p>
            </div>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-3xl font-black text-amber-400 tabular-nums hover:text-amber-300 transition-colors"
            >
              {WHATSAPP}
            </a>
          </div>
        </div>

        <div className="border-t border-slate-800 py-6 text-center text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em]">
          © 2026 {COMPANY_NAME}
        </div>
      </footer>
    </div>
  );
}


