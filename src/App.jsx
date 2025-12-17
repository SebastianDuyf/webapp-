import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Battery, 
  MapPin, 
  Smartphone, 
  Zap,
  Instagram,
  Twitter,
  Facebook
} from 'lucide-react';

/* ========================================
   CONFIG-DRIVEN CONTENT ENGINE
   (Edit this object to update site content)
   ========================================
*/
const CONTENT = {
  nav: {
    logo: "COWBOY",
    links: ["E-Bikes", "Connect", "Circular", "Leasing"],
    cta: "Order Now"
  },
  hero: {
    title: "Electric for",
    subtitle: "urban riders.",
    description: "The connected electric bike for the city rider. Smart, smooth, and silent.",
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?q=80&w=2940&auto=format&fit=crop", // Matte black vibes
    cta: "Explore the ride"
  },
  philosophy: {
    heading: "Ride the future.",
    text: "Cowboy is the connected electric bike for urban riders. It is designed to be the most efficient and enjoyable way to move around the city."
  },
  models: [
    {
      id: 1,
      name: "Cruiser",
      tagline: "The comfort ride",
      price: "€2.690",
      image: "https://images.unsplash.com/photo-1623992857500-b601f016503c?q=80&w=2000&auto=format&fit=crop", // Upright position
      color: "bg-[#EAE8E3]" // Sand accent
    },
    {
      id: 2,
      name: "Classic",
      tagline: "The agile ride",
      price: "€2.490",
      image: "https://images.unsplash.com/photo-1534065972886-f64796328325?q=80&w=2000&auto=format&fit=crop", // Sporty
      color: "bg-[#F0F0F0]" // Light Grey
    },
    {
      id: 3,
      name: "Cross",
      tagline: "The all-road ride",
      price: "€3.490",
      image: "https://images.unsplash.com/photo-1593764592116-bfb2a97c642e?q=80&w=2000&auto=format&fit=crop", // Rugged
      color: "bg-[#D4BD9F]" // Khaki accent
    }
  ],
  features: {
    title: "Integrated Intelligence",
    items: [
      {
        title: "Adaptive Power",
        desc: "Senses the road and adjusts torque instantly.",
        icon: <Zap className="w-6 h-6" />,
        colSpan: "md:col-span-8",
        bgImage: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2000&auto=format&fit=crop" // Motion blur
      },
      {
        title: "Removable Battery",
        desc: "70km range. 3.5h charge.",
        icon: <Battery className="w-6 h-6" />,
        colSpan: "md:col-span-4",
        bgImage: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2000&auto=format&fit=crop" // Tech detail
      },
      {
        title: "Cockpit Integration",
        desc: "Your phone is your dashboard.",
        icon: <Smartphone className="w-6 h-6" />,
        colSpan: "md:col-span-6",
        bgImage: "https://images.unsplash.com/photo-1669837123985-5b8cb406d203?q=80&w=2000&auto=format&fit=crop" // Phone mount
      },
      {
        title: "Theft Detection",
        desc: "GPS tracking baked into the frame.",
        icon: <MapPin className="w-6 h-6" />,
        colSpan: "md:col-span-6",
        bgImage: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2000&auto=format&fit=crop" // Computer/Tech
      }
    ]
  },
  footer: {
    links: [
      { header: "Bikes", items: ["Classic", "Cruiser", "Cross", "Circular"] },
      { header: "Support", items: ["Help Center", "Shipping", "Warranty", "Returns"] },
      { header: "Company", items: ["About us", "Press", "Careers", "Stores"] },
      { header: "Social", items: ["Instagram", "Twitter", "Facebook", "Strava"] },
    ]
  }
};

/* ========================================
   SUB-COMPONENTS
   ========================================
*/

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#FBFBFB]/80 backdrop-blur-md border-b border-black/5' : 'bg-transparent text-white'}`}>
      <div className="max-w-[1800px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className={`font-bold text-xl tracking-tighter ${scrolled ? 'text-black' : 'text-white'}`}>
          {CONTENT.nav.logo}
        </a>

        {/* Desktop Links */}
        <div className={`hidden md:flex gap-8 text-sm font-medium tracking-tight ${scrolled ? 'text-black' : 'text-white/90'}`}>
          {CONTENT.nav.links.map((link) => (
            <a key={link} href="#" className="hover:opacity-60 transition-opacity">
              {link}
            </a>
          ))}
        </div>

        {/* CTA & Menu */}
        <div className="flex items-center gap-4">
          <button className={`hidden md:block px-6 py-2.5 rounded-full text-sm font-medium transition-all ${scrolled ? 'bg-black text-white hover:bg-black/80' : 'bg-white text-black hover:bg-white/90'}`}>
            {CONTENT.nav.cta}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden p-2 ${scrolled ? 'text-black' : 'text-white'}`}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-[#FBFBFB] h-screen p-6 border-t border-black/5 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-medium text-black">
              {CONTENT.nav.links.map((link) => (
                <a key={link} href="#" className="border-b border-black/10 pb-4">{link}</a>
              ))}
              <button className="bg-black text-white py-4 rounded-full mt-4 w-full">
                {CONTENT.nav.cta}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <header className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0">
        <img 
          src={CONTENT.hero.image} 
          alt="Hero" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-[1800px] mx-auto px-6 flex flex-col justify-end pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-sans font-bold text-white tracking-tighter leading-[0.9]">
            {CONTENT.hero.title} <br />
            <span className="text-white/60">{CONTENT.hero.subtitle}</span>
          </h1>
          <div className="mt-12 flex flex-col md:flex-row items-start md:items-center gap-8">
            <p className="text-white/80 text-lg md:text-xl max-w-md leading-relaxed">
              {CONTENT.hero.description}
            </p>
            <button className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform">
              {CONTENT.hero.cta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

const Philosophy = () => {
  return (
    <section className="py-32 md:py-48 bg-[#FBFBFB] px-6">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-7"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight text-black">
            {CONTENT.philosophy.heading}
          </h2>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:col-span-5"
        >
          <p className="text-xl md:text-2xl text-black/60 leading-relaxed">
            {CONTENT.philosophy.text}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const ModelShowcase = () => {
  return (
    <section className="py-24 bg-[#FBFBFB]">
      <div className="overflow-x-auto pb-12 hide-scrollbar">
        <div className="flex px-6 gap-6 min-w-max">
          {CONTENT.models.map((model, i) => (
            <motion.div 
              key={model.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative w-[85vw] md:w-[600px] h-[700px] ${model.color} rounded-[2rem] overflow-hidden group cursor-pointer`}
            >
              <div className="absolute top-8 left-8 z-10">
                <h3 className="text-4xl font-bold tracking-tight text-black">{model.name}</h3>
                <p className="text-black/60 text-lg mt-1">{model.tagline}</p>
              </div>
              
              <div className="absolute bottom-8 left-8 z-10 flex items-center gap-4">
                 <span className="font-medium text-black">{model.price}</span>
                 <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4" />
                 </div>
              </div>

              <img 
                src={model.image} 
                alt={model.name} 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeatureGrid = () => {
  return (
    <section className="py-32 bg-[#1D1D1D] text-white px-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-24">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">{CONTENT.features.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {CONTENT.features.items.map((item, index) => (
            <motion.div 
              key={index}
              className={`${item.colSpan} relative min-h-[500px] rounded-3xl overflow-hidden bg-[#2A2A2A] group`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Background Image */}
              <img 
                src={item.bgImage} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
              />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 p-10 flex flex-col justify-between">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-bold tracking-tight mb-2">{item.title}</h3>
                  <p className="text-white/60 text-lg">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#FBFBFB] pt-32 pb-12 px-6 border-t border-black/5">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 mb-24">
          {CONTENT.footer.links.map((section, idx) => (
            <div key={idx}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-black/40 mb-8">{section.header}</h4>
              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-lg md:text-xl font-medium text-black hover:text-black/60 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 pt-12 border-t border-black/10">
          <h1 className="text-[12vw] leading-none font-bold tracking-tighter text-black/10 select-none">
            COWBOY
          </h1>
          <div className="flex gap-6 text-sm text-black/40 font-medium">
            <span>© 2024 Cowboy</span>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ========================================
   MAIN APP COMPONENT
   ========================================
*/
export default function CowboyLanding() {
  return (
    <main className="bg-[#FBFBFB] min-h-screen selection:bg-black selection:text-white">
      <Navbar />
      <Hero />
      <Philosophy />
      <ModelShowcase />
      <FeatureGrid />
      <Footer />
    </main>
  );
}
