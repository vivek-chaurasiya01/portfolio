'use client';
import React from 'react';
import { ArrowUp } from 'lucide-react';
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from 'react-icons/fa6';
import ScrollReveal from './common/ScrollReveal';

const Footer = () => {
  const scrollToSection = (e, targetId) => {
    if (e) e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Me', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Education', id: 'education' },
    { name: 'Certifications', id: 'certifications' },
    { name: 'Services', id: 'services' },
    { name: 'Blogs', id: 'blogs' },
    { name: 'Statistics', id: 'statistics' },
    { name: 'Contact', id: 'contact' },
  ];

  const instagramUrl =
    'https://www.instagram.com/vivek_chaurasiya2332?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==';
  const linkedinUrl = 'https://www.linkedin.com/in/vivek-chaurasiya-84919029b';
  const githubUrl = 'https://github.com/vivek-chaurasiya01';
  const whatsappUrl = 'https://wa.me/917068767516';
  const phoneHref = 'tel:+917068767516';
  const emailAddress = 'vivekchaurasiya.dev@gmail.com';

  return (
    <footer className="relative z-10 bg-gradient-to-b from-slate-50/80 to-white border-t border-gray-200/80 shadow-[0_-8px_30px_rgba(15,23,42,0.03)] text-gray-700 overflow-hidden select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-12 sm:pt-14 pb-8">

        {/* Main 3-Column Clean Footer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-gray-200/80">

          {/* Column 1: Brand Logo, Bio & Social Icons */}
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 space-y-5 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center justify-center lg:justify-start cursor-pointer"
              aria-label="Scroll to top"
            >
              <img
                src="/logo.png"
                alt="Vivek Chaurasiya"
                className="h-14 sm:h-16 w-auto max-w-[260px] object-contain select-none"
              />
            </button>

            <p className="text-sm text-gray-600 leading-relaxed max-w-md mx-auto lg:mx-0">
              Full Stack <strong className="text-gray-900 font-semibold">MERN &amp; Flutter Developer</strong> building scalable web portals, secure REST APIs, and cross-platform mobile applications.
            </p>

            {/* Social Media Icons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-gray-200/90 bg-white flex items-center justify-center text-gray-800 hover:text-white hover:bg-gray-900 hover:border-gray-900 transition-all shadow-[0_3px_10px_rgba(15,23,42,0.06)] hover:-translate-y-0.5"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-gray-200/90 bg-white flex items-center justify-center text-[#0a66c2] hover:text-white hover:bg-[#0a66c2] hover:border-[#0a66c2] transition-all shadow-[0_3px_10px_rgba(15,23,42,0.06)] hover:-translate-y-0.5"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-gray-200/90 bg-white flex items-center justify-center text-[#25D366] hover:text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all shadow-[0_3px_10px_rgba(15,23,42,0.06)] hover:-translate-y-0.5"
                aria-label="WhatsApp"
                title="WhatsApp (+91 7068767516)"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl border border-gray-200/90 bg-white flex items-center justify-center text-[#E1306C] hover:text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all shadow-[0_3px_10px_rgba(15,23,42,0.06)] hover:-translate-y-0.5"
                aria-label="Instagram Profile"
                title="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${emailAddress}`}
                className="w-10 h-10 rounded-xl border border-gray-200/90 bg-white flex items-center justify-center text-emerald-600 hover:text-white hover:bg-emerald-600 hover:border-emerald-600 transition-all shadow-[0_3px_10px_rgba(15,23,42,0.06)] hover:-translate-y-0.5"
                aria-label="Email"
                title="Email"
              >
                <FaEnvelope className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>

          {/* Column 2: Quick Navigation */}
          <ScrollReveal
            direction="up"
            delay={60}
            className="lg:col-span-3 space-y-4 text-center lg:text-left"
          >
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 max-w-xs mx-auto lg:mx-0">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="text-xs sm:text-sm font-medium text-gray-600 hover:text-emerald-600 text-center lg:text-left transition-all hover:translate-x-0.5 cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Column 3: Direct Connect */}
          <ScrollReveal
            direction="right"
            delay={120}
            className="lg:col-span-4 space-y-4 text-center lg:text-left"
          >
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest">
              Direct Connect
            </h4>

            <div className="space-y-2.5 text-xs sm:text-sm text-gray-600 flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-2.5">
                <FaLocationDot className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Ram Ram Bank Chauraha, Lucknow, UP</span>
              </div>
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-2.5 hover:text-emerald-700 transition-colors"
              >
                <FaEnvelope className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{emailAddress}</span>
              </a>
            </div>

            {/* Call Now & WhatsApp Quick Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 pt-1 max-w-md mx-auto lg:mx-0">
              <a
                href={phoneHref}
                className="flex items-center justify-center sm:justify-start gap-3 px-4 py-3 rounded-xl bg-white border border-gray-200/90 hover:border-emerald-400 shadow-[0_4px_14px_rgba(15,23,42,0.05)] hover:shadow-[0_8px_22px_rgba(4,15,26,0.12)] transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/80 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                  <FaPhone className="w-3.5 h-3.5" />
                </div>
                <div className="text-left min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Call Now
                  </div>
                  <div className="text-xs font-bold text-gray-900 whitespace-nowrap">
                    +91 7068767516
                  </div>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start gap-3 px-4 py-3 rounded-xl bg-white border border-gray-200/90 hover:border-[#25D366] shadow-[0_4px_14px_rgba(15,23,42,0.05)] hover:shadow-[0_8px_22px_rgba(37,211,102,0.16)] transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                  <FaWhatsapp className="w-4 h-4" />
                </div>
                <div className="text-left min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    WhatsApp
                  </div>
                  <div className="text-xs font-bold text-gray-900 whitespace-nowrap">
                    +91 7068767516
                  </div>
                </div>
              </a>
            </div>
          </ScrollReveal>

        </div>

        {/* Sub-Footer: Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} <strong className="text-gray-900 font-bold">Vivek Chaurasiya</strong> • All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:border-emerald-500 hover:text-emerald-700 bg-white text-gray-800 font-bold shadow-[0_3px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_6px_18px_rgba(4,15,26,0.12)] transition-all cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-600" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
