'use client';
import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { CalendarCheck, Code2, Download, Mail, Phone, Send, User, X } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { GithubIcon, LinkedinIcon } from './common/TechIcons';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa6';
import { toast } from 'react-toastify';
import { portfolioApi } from '../lib/api';
import { SkeletonImage } from './common/SkeletonImage';

const Hero = () => {
  const heroRef = useRef(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoForm, setDemoForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [booking, setBooking] = useState(false);

  useGSAP(() => {
    gsap.from('.hero-left-anim > *', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
    });

    gsap.from('.hero-image-anim', {
      opacity: 0,
      scale: 0.98,
      duration: 0.7,
      ease: 'power2.out',
      delay: 0.1,
    });
  }, { scope: heroRef });

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Vievk_Resume (4).pdf';
    link.download = 'Vivek_Chaurasiya_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Resume download initiated! 📄");
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookDemoSubmit = async (e) => {
    e.preventDefault();
    if (!demoForm.name.trim() || !demoForm.email.trim() || !demoForm.phone.trim()) {
      toast.error('Please fill in Name, Email, and Phone.');
      return;
    }

    setBooking(true);
    try {
      const res = await portfolioApi.bookDemo({
        name: demoForm.name.trim(),
        email: demoForm.email.trim(),
        phone: demoForm.phone.trim(),
        message: demoForm.message.trim(),
      });
      toast.success(res.message || 'Demo booked successfully! 🚀');
      setDemoForm({ name: '', email: '', phone: '', message: '' });
      setDemoModalOpen(false);
    } catch (err) {
      toast.error(err.message || 'Failed to book demo. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="scroll-mt-24 relative z-10 w-full bg-gradient-to-b from-white/30 via-transparent to-emerald-50/35 border-b border-emerald-900/10 shadow-[0_12px_32px_-4px_rgba(15,23,42,0.06)]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 sm:pt-8 lg:pt-10 pb-8 sm:pb-10 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

        {/* LEFT COLUMN: Hero Typography, CTAs, Socials */}
        <div className="hero-left-anim lg:col-span-7 flex flex-col items-start text-left">
          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-gray-900 tracking-[-0.015em] leading-[1.15] mb-3">
            Vivek <span className="text-emerald-600 font-extrabold">Chaurasiya</span>
          </h1>

          {/* Typing Subtitle */}
          <div className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700 tracking-normal mb-5 flex items-center gap-2.5">
            <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 stroke-[2.5] shrink-0" />
            <TypeAnimation
              sequence={[
                'MERN Stack Developer',
                2000,
                'Flutter Developer',
                2000,
                'Full Stack Engineer',
                2000,
                'React.js & Node.js Specialist',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={true}
              className="text-gray-800 font-semibold"
            />
          </div>

          {/* Bio Paragraph */}
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl mb-8 font-normal">
            Passionate <strong className="text-gray-900 font-semibold">Full Stack &amp; Flutter Developer</strong> with 1.5+ years of production experience at <span className="text-emerald-700 font-bold">Digicoders Private Limited</span>. Crafting high-performance web &amp; mobile applications with <strong className="text-gray-900 font-semibold">React.js, Next.js, Node.js, Express.js, MongoDB, Flutter,</strong> and <strong className="text-gray-900 font-semibold">Tailwind CSS</strong>—backed by scalable REST APIs and clean, responsive UI.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 w-full sm:w-auto">
            <button
              onClick={handleDownloadResume}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap rounded-lg shadow-sm"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setDemoModalOpen(true)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 hover:border-emerald-400 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap rounded-lg shadow-sm"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Demo</span>
            </button>

            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-gray-900 bg-white hover:bg-emerald-50 hover:text-emerald-700 border border-gray-300 hover:border-emerald-600 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap rounded-lg shadow-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Bottom Strip: Socials Icons */}
          <div className="pt-6 border-t border-gray-100 w-full">
            <div className="flex items-center gap-3">
              {/* WhatsApp */}
              <a
                href="https://wa.me/917068767516"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp (+91 7068767516)"
                className="w-10 h-10 rounded-full bg-emerald-50 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-emerald-200 hover:border-[#25D366] flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/vivek_chaurasiya2332?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram (@vivek_chaurasiya2332)"
                className="w-10 h-10 rounded-full bg-pink-50 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-[#e1306c] hover:text-white border border-pink-200 hover:border-transparent flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <FaInstagram className="w-5 h-5" />
              </a>

              {/* Call Now */}
              <a
                href="tel:+917068767516"
                aria-label="Call Now"
                title="Call Now (+91 7068767516)"
                className="w-10 h-10 rounded-full bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-600 flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/vivek-chaurasiya-84919029b"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn Profile"
                className="w-10 h-10 rounded-full bg-sky-50 hover:bg-[#0a66c2] text-[#0a66c2] hover:text-white border border-sky-200 hover:border-[#0a66c2] flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/vivek-chaurasiya01"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub Profile"
                className="w-10 h-10 rounded-full bg-gray-50 hover:bg-gray-900 text-gray-800 hover:text-white border border-gray-200 hover:border-gray-900 flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Profile Photo */}
        <div className="hero-image-anim lg:col-span-5 flex justify-center lg:justify-end">
          <div className="max-w-[420px] w-full aspect-[4/4.5] rounded-2xl overflow-hidden bg-white border border-gray-200/90 shadow-[0_14px_34px_rgba(15,23,42,0.10)] hover:border-emerald-300 hover:shadow-[0_18px_42px_rgba(5,150,105,0.14)] transition-all duration-300">
            <SkeletonImage
              src="/hero-portrait.webp"
              alt="Vivek Chaurasiya - MERN Stack & Flutter Developer"
              priority
              className="w-full h-full object-cover object-top select-none"
            />
          </div>
        </div>

        </div>
      </div>

      {/* Book Demo Modal */}
      {demoModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/65 backdrop-blur-sm p-4"
            onClick={() => setDemoModalOpen(false)}
          >
            <div
              className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-gray-200 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="px-6 py-4 bg-emerald-50/70 border-b border-emerald-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                  Schedule Live Session
                </span>
                <h3 className="text-lg font-bold text-gray-900">Book a Project Demo</h3>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="w-8 h-8 rounded-md bg-white border border-gray-200 text-gray-600 hover:text-gray-900 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleBookDemoSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Your Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={demoForm.name}
                    onChange={(e) => setDemoForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={demoForm.email}
                    onChange={(e) => setDemoForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={demoForm.phone}
                    onChange={(e) => setDemoForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={demoForm.message}
                  onChange={(e) => setDemoForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me what you'd like to see in the demo..."
                  className="w-full px-3.5 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm resize-none"
                />
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  className="flex-1 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={booking}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  <span>{booking ? 'Booking...' : 'Book Demo'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
};

export default Hero;
