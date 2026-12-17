'use client';
import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight, ArrowUp } from 'lucide-react';
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from 'react-icons/fa6';

const exploreLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About Me', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
];

const moreLinks = [
  { name: 'Education', id: 'education' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Services', id: 'services' },
  { name: 'Client Say', id: 'reviews' },
  // { name: 'Blogs', id: 'blogs' },
  { name: 'Statistics', id: 'statistics' },
  { name: 'Contact', id: 'contact' },
];

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();

  const scrollToSection = (e, targetId) => {
    if (e) e.preventDefault();

    if (pathname !== '/') {
      router.push(`/#${targetId}`);
      return;
    }

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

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

  const instagramUrl =
    'https://www.instagram.com/vivek_chaurasiya2332?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==';
  const linkedinUrl = 'https://www.linkedin.com/in/vivek-chaurasiya-84919029b';
  const githubUrl = 'https://github.com/vivek-chaurasiya01';
  const whatsappUrl = 'https://wa.me/917068767516';
  const phoneHref = 'tel:+917068767516';
  const emailAddress = 'vivekchaurasiya.dev@gmail.com';

  return (
    <footer className="relative z-10 bg-white border-t border-gray-200 text-gray-700 overflow-hidden select-none">
      {/* Subtle Top Emerald Accent Line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-10 lg:py-12">
        {/* Top Availability & Quick CTA Bar */}
        <div className="pb-8 mb-8 border-b border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span>OPEN TO WORK</span>
            </span>
            <p className="text-xs sm:text-sm text-gray-600 font-medium">
              Available for Full-Time Engineering Roles &amp; Freelance Projects
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => scrollToSection(e, 'contact')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all cursor-pointer shrink-0"
          >
            <span>Let&apos;s Build Together</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Main 4-Column Clean Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-gray-200/80">
          {/* Column 1: Brand, Bio & Socials */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-3 cursor-pointer text-left"
              aria-label="Scroll to top"
            >
              <img
                src="/logo.png?v=3"
                alt="Vivek Chaurasiya"
                className="h-12 sm:h-13 w-auto object-contain select-none"
              />
              <div className="leading-tight">
                <div className="text-base sm:text-lg font-extrabold tracking-tight text-gray-900">
                  Vivek <span className="text-emerald-600">Chaurasiya</span>
                </div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-500">
                  MERN Stack Developer
                </div>
              </div>
            </button>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-sm">
              Full Stack <strong className="text-gray-900 font-semibold">MERN &amp; Flutter Developer</strong> crafting scalable web portals, secure REST APIs, and cross-platform mobile apps.
            </p>

            {/* Social Media Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-none border border-gray-200 bg-gray-50/70 flex items-center justify-center text-gray-800 hover:text-white hover:bg-gray-900 hover:border-gray-900 transition-all"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-none border border-gray-200 bg-gray-50/70 flex items-center justify-center text-[#0a66c2] hover:text-white hover:bg-[#0a66c2] hover:border-[#0a66c2] transition-all"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-none border border-gray-200 bg-gray-50/70 flex items-center justify-center text-[#25D366] hover:text-white hover:bg-[#25D366] hover:border-[#25D366] transition-all"
                aria-label="WhatsApp"
                title="WhatsApp (+91 7068767516)"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-none border border-gray-200 bg-gray-50/70 flex items-center justify-center text-[#E1306C] hover:text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all"
                aria-label="Instagram Profile"
                title="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${emailAddress}`}
                className="w-9 h-9 rounded-none border border-gray-200 bg-gray-50/70 flex items-center justify-center text-emerald-600 hover:text-white hover:bg-emerald-600 hover:border-emerald-600 transition-all"
                aria-label="Email"
                title="Email"
              >
                <FaEnvelope className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Explore Links */}
          <div className="lg:col-span-2 space-y-3 text-center lg:text-left">
            <h4 className="text-[11px] font-mono font-bold text-gray-900 uppercase tracking-widest">
              Explore
            </h4>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={(e) => scrollToSection(e, link.id)}
                    className="text-xs sm:text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Portfolio Sections */}
          <div className="lg:col-span-2 space-y-3 text-center lg:text-left">
            <h4 className="text-[11px] font-mono font-bold text-gray-900 uppercase tracking-widest">
              Sections
            </h4>
            <ul className="space-y-2">
              {moreLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={(e) => scrollToSection(e, link.id)}
                    className="text-xs sm:text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Connect */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-3.5 text-center lg:text-left">
            <h4 className="text-[11px] font-mono font-bold text-gray-900 uppercase tracking-widest">
              Direct Connect
            </h4>

            <div className="space-y-2 text-xs sm:text-sm text-gray-600 flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-2">
                <FaLocationDot className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Ram Ram Bank Chauraha, Lucknow, UP</span>
              </div>
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-2 hover:text-emerald-700 transition-colors"
              >
                <FaEnvelope className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{emailAddress}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-w-md mx-auto lg:mx-0">
              <a
                href={phoneHref}
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-none bg-gray-50/70 hover:bg-white border border-gray-200 hover:border-emerald-500 transition-all group"
              >
                <div className="w-8 h-8 rounded-none bg-emerald-50 border border-emerald-200 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                  <FaPhone className="w-3.5 h-3.5" />
                </div>
                <div className="text-left min-w-0">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">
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
                className="flex items-center gap-3 px-3.5 py-2.5 rounded-none bg-gray-50/70 hover:bg-white border border-gray-200 hover:border-[#25D366] transition-all group"
              >
                <div className="w-8 h-8 rounded-none bg-emerald-50 border border-emerald-200 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                  <FaWhatsapp className="w-4 h-4" />
                </div>
                <div className="text-left min-w-0">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">
                    WhatsApp
                  </div>
                  <div className="text-xs font-bold text-gray-900 whitespace-nowrap">
                    +91 7068767516
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()}{' '}
            <strong className="text-gray-900 font-bold">Vivek Chaurasiya</strong> • All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-mono text-[11px] text-gray-400">
              Built with Next.js &amp; MERN Stack
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-none border border-gray-200 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white bg-gray-50/70 text-gray-800 font-bold transition-all cursor-pointer group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-emerald-600 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
