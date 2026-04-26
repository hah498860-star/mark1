/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  Scissors,
  Sparkle,
  Palette,
  Flower2,
  ArrowRight,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  Menu,
  X
} from 'lucide-react';
import React, { useState } from 'react';

const IMAGES = {
  hero: "https://res.cloudinary.com/dosfzzllz/image/upload/v1777114195/ChatGPT_Image_Apr_25_2026_02_06_11_PM_exziod.png",
  about: "https://i.ibb.co/yw8pngY/Chat-GPT-Image-Apr-25-2026-02-06-00-PM.png",
  map: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTAsma_r0k6NYWh3-iADu_wTMPRKPHLvuCbgrz80AB4v_0jorJptnIV22XCxvUp_hGUPe4BCQ2pVCPpDw-I-pLRG7-21tECfAUZI02PopAUEGMzH1fsum5ZgfBiFH4wBAzluXGi4HwiWZ31nHJQYoNgFrk9R1ACq4gKf5r3AW0PV4lwpzcnO43XEaMl7jiXgg09hgjli3M1TxvOvLotbuQBGRUw3N29FYWTi9QrE-hIithwVaTm0fkm3B6BUbUQkURrHK8toR2MpzO"
};

const NAV_ITEMS = ['Home', 'About', 'Services', 'Reviews', 'Contact'];

const SERVICES_DATA = [
  {
    title: 'Hair Care & Styling', icon: Scissors,
    items: ['Haircuts & Styling (Men, Women, Kids)', 'Hair Coloring (Balayage, Highlights, Global)', 'Chemical Treatments (Keratin, Rebonding)', 'Hair Spa & Anti-Hair Fall Treatments']
  },
  {
    title: 'Skin Care & Facials', icon: Sparkle,
    items: ['Premium Facials', 'Skin Polishing', 'Anti-Aging Treatments', 'Acne Treatments']
  },
  {
    title: 'Nail Art & Care', icon: Sparkle,
    items: ['Aroma Manicures & Pedicures', 'Artificial Nail Extensions', 'Nail Art & Designs']
  },
  {
    title: 'Makeup & Bridal', icon: Palette,
    items: ['Pre-Bridal Packages', 'HD & Airbrush Bridal Makeup', 'Groom Makeup', 'Party & Event Makeup']
  },
  {
    title: 'Wellness & Spa', icon: Flower2,
    items: ['Body Massages', 'Spa Therapies', 'Waxing & Threading']
  },
];

const REVIEWS_DATA = [
  {
    name: 'Vyomini L.',
    text: 'I finally got my dream hair colour from this salon. The stylist was really hardworking and has great experience. Highly recommend their work!'
  },
  {
    name: 'Maitri S.',
    text: 'In totally love with my new look! Hair colour balayage with keratin treatment done perfectly. Staff is very polite and services are provided as promised.'
  },
  {
    name: 'Meghna R.',
    text: 'I was looking for a new salon and went for a haircut based on reviews. The stylist gave me a nice fresh haircut that completely changed my look. The cherry on the cake is its pocket-friendly charges!'
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('appointment');
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', date: '', notes: '' });

  const openWhatsAppForm = (e: React.MouseEvent, type: string, defaultService = '') => {
    e.preventDefault();
    setModalType(type);
    setFormData({ name: '', phone: '', service: defaultService, date: '', notes: '' });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, phone, service, date, notes } = formData;
    const typeText = modalType === 'home' ? 'Home Service Inquiry' : 'Salon Appointment Booking';
    const text = `Hello Latest Salon,%0A%0AI would like to make a *${typeText}*.%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Interested Service:* ${service || 'General'}%0A*Preferred Date/Time:* ${date || 'Not specified'}%0A*Additional Notes:* ${notes || 'None'}%0A%0APlease let me know your availability.`;
    window.open(`https://wa.me/917940086535?text=${text}`, '_blank');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#fbf9f8]/95 backdrop-blur-md border-b border-border-light">
        <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
          <div className="text-2xl font-serif tracking-[0.3em] uppercase">
            LATEST SALON
          </div>

          <div className="hidden md:flex items-center space-x-12">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative group font-serif text-sm tracking-[0.2em] uppercase text-charcoal-muted hover:text-primary-gold transition-colors duration-300"
              >
                {item}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-primary-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <button onClick={(e) => openWhatsAppForm(e, 'appointment')} className="bg-primary-gold text-white px-6 py-3 text-xs tracking-[0.1em] font-semibold uppercase hover:bg-opacity-90 hover:shadow-md transition-all duration-300 rounded-[2px] transform hover:-translate-y-0.5 active:scale-95 inline-block text-center">
              Book Appointment
            </button>
          </div>

          <button
            className="md:hidden text-charcoal"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-border-light absolute w-full px-8 py-6"
          >
            <div className="flex flex-col space-y-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="font-serif text-sm tracking-[0.2em] uppercase text-charcoal-muted"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button onClick={(e) => openWhatsAppForm(e, 'appointment')} className="bg-primary-gold text-white px-6 py-3 text-xs tracking-[0.1em] font-semibold uppercase rounded-[2px] inline-block text-center">
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <header className="relative w-full h-screen min-h-[700px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={IMAGES.hero}
              alt="Salon Interior"
              className="w-full h-full object-cover object-right md:object-center opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#fbf9f8] via-[#fbf9f8]/70 to-[#fbf9f8]/10 md:to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-8">
                Experience Ahmedabad’s Best Beauty & Grooming.
              </h1>
              <p className="text-lg md:text-xl text-charcoal-muted mb-10 leading-relaxed font-light">
                Serving thousands of happy customers since 1998 with premium haircare, skincare, and bridal makeup at Latest Salon.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button onClick={(e) => openWhatsAppForm(e, 'appointment')} className="bg-primary-gold text-white px-10 py-5 text-sm tracking-[0.2em] uppercase font-semibold hover:bg-opacity-90 transition-all duration-300 rounded-[2px] inline-block text-center transform hover:-translate-y-1 hover:shadow-xl active:scale-95">
                  Book an Appointment
                </button>
                <button onClick={(e) => openWhatsAppForm(e, 'home')} className="border border-outline text-charcoal px-10 py-5 text-sm tracking-[0.2em] uppercase font-semibold hover:bg-surface-container transition-all duration-300 rounded-[2px] inline-block text-center bg-white/10 backdrop-blur-sm hover:backdrop-blur-none transform hover:-translate-y-1 hover:shadow-lg active:scale-95">
                  Inquire Home Service
                </button>
              </div>
            </motion.div>
          </div>
        </header>

        {/* Stats Banner */}
        <section className="bg-white border-y border-border-light py-20">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-border-light">
            <div className="py-6 md:py-0 group cursor-default">
              <h2 className="text-4xl font-serif text-primary-gold mb-2 transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">25+</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted font-semibold transition-colors duration-300 group-hover:text-charcoal-muted/70">Years of Excellence</p>
            </div>
            <div className="py-6 md:py-0 group cursor-default">
              <h2 className="text-4xl font-serif text-primary-gold mb-2 transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">3,800+</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted font-semibold transition-colors duration-300 group-hover:text-charcoal-muted/70">Happy Customers</p>
            </div>
            <div className="py-6 md:py-0 group cursor-default">
              <div className="flex items-center justify-center space-x-2 transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1">
                <h2 className="text-4xl font-serif text-primary-gold">4.7</h2>
                <Star className="text-primary-gold fill-primary-gold" size={24} />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted font-semibold transition-colors duration-300 group-hover:text-charcoal-muted/70">Highly Rated</p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-[#fbf9f8]">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-serif mb-6">Our Premium Services</h2>
              <div className="w-16 h-[2px] bg-primary-gold mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_DATA.map((service, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="bg-white p-10 border border-border-light flex flex-col items-start hover:shadow-2xl transition-all duration-500 group cursor-pointer"
                >
                  <div className="w-14 h-14 bg-[#efeded] flex items-center justify-center rounded-full text-primary-gold mb-8 transition-all duration-500 group-hover:bg-primary-gold group-hover:text-white transform group-hover:rotate-12 group-hover:scale-110">
                    <service.icon size={28} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-serif mb-6 leading-tight transition-colors duration-300 group-hover:text-primary-gold">{service.title}</h3>
                  <ul className="text-charcoal-muted mb-8 leading-relaxed font-light flex-1 space-y-3">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-primary-gold mr-2 mt-1.5 text-xs">◆</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={(e) => openWhatsAppForm(e, 'appointment', service.title)}
                    className="group flex items-center justify-between text-xs tracking-[0.2em] uppercase font-semibold text-primary-gold hover:opacity-80 transition-all mt-auto pt-4 border-t border-border-light w-full"
                  >
                    Book Service
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={16} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 bg-white border-y border-border-light overflow-hidden">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] overflow-hidden"
            >
              <img
                src={IMAGES.about}
                alt="Expert Stylist"
                className="w-full h-full object-cover object right"
                style={{
                  objectPosition: '80% 20%',
                }}
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <div className="flex flex-col items-start">
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Your Beauty, Our Expertise</h2>
              <div className="w-16 h-[2px] bg-primary-gold mb-10" />
              <div className="space-y-6 text-lg text-charcoal-muted leading-relaxed font-light">
                <p>
                  Established in 1998, Latest Salon has grown into a leading name in Ahmedabad's beauty and wellness industry. With over two decades of expertise, we offer a comprehensive array of services tailored to enhance your natural beauty.
                </p>
                <p>
                  Our talented team uses premium salon-grade products and state-of-the-art tools to ensure a luxurious, hygienic experience for every client. From our skilled professionals who are up-to-date with the latest trends to our strict adherence to cleanliness and sanitation, we prioritize your satisfaction.
                </p>
                <p>
                  For ultimate flexibility, we offer both in-salon visits and convenient home services without compromising on quality or affordability.
                </p>
              </div>
              <a href="#reviews" className="mt-12 border border-charcoal px-10 py-5 text-sm tracking-[0.2em] uppercase font-semibold hover:bg-charcoal hover:text-white transition-all rounded-[2px] inline-block text-center">
                Discover Our Story
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="reviews" className="py-32 bg-[#fbf9f8]">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-serif mb-6">What Our Clients Say</h2>
              <div className="w-16 h-[2px] bg-primary-gold mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {REVIEWS_DATA.map((review, idx) => (
                <div key={idx} className="bg-white p-12 border border-border-light flex flex-col h-full transform hover:-translate-y-1 transition-all">
                  <div className="flex space-x-1 mb-8 text-primary-gold">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-lg italic text-charcoal leading-relaxed mb-8 flex-1 font-light opacity-90">
                    "{review.text}"
                  </p>
                  <div className="pt-8 border-t border-border-light">
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-charcoal-muted">
                      {review.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-charcoal text-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-20 border-b border-white/10 pb-20">
          {/* Brand */}
          <div className="space-y-8">
            <h4 className="text-2xl font-serif tracking-[0.3em] uppercase">LATEST SALON</h4>
            <div className="space-y-4 text-white/60 font-light leading-relaxed">
              <p>
                <strong>Primary:</strong> 1st Floor, Shop No. 6, Shanti Arcade, 132 Feet Ring Road, Naranpura, Ahmedabad 380013<br /><br />
                <strong>Secondary:</strong> Shop-6, Upper Level, Jay Kunj Complex, Navrangpura, Ahmedabad 380009
              </p>
              <div className="flex items-center space-x-3 text-white/80">
                <Phone size={18} />
                <span>+91 7940 08 65 35</span>
              </div>
              <div className="flex items-center space-x-3 text-white/80">
                <Mail size={18} />
                <span>hello@latestsalon.com</span>
              </div>
            </div>
          </div>

          {/* Operating Hours & Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h5 className="text-xs tracking-[0.2em] uppercase font-semibold text-primary-gold">Operating Hours</h5>
              <div className="space-y-2 text-white/60 font-light">
                <p className="flex items-center space-x-2">
                  <Clock size={16} className="text-primary-gold/50" />
                  <span>Mon - Sun</span>
                </p>
                <p>9:00 AM – 9:00 PM</p>
              </div>
            </div>
            <div className="space-y-6">
              <h5 className="text-xs tracking-[0.2em] uppercase font-semibold text-primary-gold">Quick Links</h5>
              <ul className="space-y-3 text-white/40 text-xs tracking-widest uppercase hover:text-white/80 transition-colors">
                <li><a href="#about" className="hover:text-primary-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#about" className="hover:text-primary-gold transition-colors">Terms of Service</a></li>
                <li><a href="#contact" className="hover:text-primary-gold transition-colors">Careers</a></li>
                <li><a href="#services" className="hover:text-primary-gold transition-colors">Gift Cards</a></li>
              </ul>
            </div>
          </div>

          {/* Map Placeholder */}
          <a href="https://maps.google.com/?q=Shanti+Arcade,+132+Feet+Ring+Road,+Naranpura,+Ahmedabad" target="_blank" rel="noopener noreferrer" className="relative h-64 bg-white/5 overflow-hidden rounded-[2px] group block">
            <img
              src={IMAGES.map}
              alt="Map Location"
              className="w-full h-full object-cover opacity-30 grayscale group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="p-4 bg-primary-gold rounded-full shadow-lg">
                <MapPin size={24} className="text-white" />
              </div>
            </div>
          </a>
        </div>

        <div className="max-w-7xl mx-auto px-8 pt-12 flex flex-col md:flex-row justify-between items-center text-xs tracking-[0.2em] uppercase font-semibold text-white/30">
          <p>© 2024 LATEST SALON. ALL RIGHTS RESERVED.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="https://instagram.com/latestsalon" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
            <a href="https://facebook.com/latestsalon" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a>
            <a href="https://twitter.com/latestsalon" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/917940086535?text=Hello,%20I'm%20contacting%20you%20from%20your%20website"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" strokeWidth="0" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      {/* Booking Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-white w-full max-w-xl shadow-2xl rounded-[2px] overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex justify-between items-center p-8 border-b border-border-light bg-[#fbf9f8]">
              <h3 className="text-2xl font-serif">
                {modalType === 'home' ? 'Inquire Home Service' : 'Book an Appointment'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-charcoal-muted hover:text-charcoal transition-colors">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-8 overflow-y-auto space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.1em] font-semibold text-charcoal-muted">Full Name *</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full border border-border-light p-3 focus:outline-none focus:border-primary-gold transition-colors rounded-none" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.1em] font-semibold text-charcoal-muted">Phone Number *</label>
                  <input required type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full border border-border-light p-3 focus:outline-none focus:border-primary-gold transition-colors rounded-none" placeholder="+91" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.1em] font-semibold text-charcoal-muted">Select Service</label>
                <select value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })} className="w-full border border-border-light p-3 focus:outline-none focus:border-primary-gold transition-colors rounded-none bg-white text-charcoal">
                  <option value="">General Inquiry</option>
                  <option value="Hair Care & Styling">Hair Care & Styling</option>
                  <option value="Skin Care & Facials">Skin Care & Facials</option>
                  <option value="Nail Art & Care">Nail Art & Care</option>
                  <option value="Makeup & Bridal">Makeup & Bridal</option>
                  <option value="Wellness & Spa">Wellness & Spa</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.1em] font-semibold text-charcoal-muted">Preferred Date & Time</label>
                <input type="text" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} className="w-full border border-border-light p-3 focus:outline-none focus:border-primary-gold transition-colors rounded-none" placeholder="e.g. Next Monday Morning" />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-[0.1em] font-semibold text-charcoal-muted">Additional Notes (Optional)</label>
                <textarea rows={3} value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} className="w-full border border-border-light p-3 focus:outline-none focus:border-primary-gold transition-colors rounded-none resize-none" placeholder="Any specific requirements?"></textarea>
              </div>

              <button type="submit" className="w-full bg-primary-gold text-white py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-opacity-90 transition-all rounded-[2px] mt-4">
                Continue to WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
