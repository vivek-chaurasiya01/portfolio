'use client';
import React from 'react';
import { Briefcase, MapPin, GraduationCap, Layers, Compass, Target, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './common/ScrollReveal';
import { SkeletonImage } from './common/SkeletonImage';

const AboutSection = () => {
  const highlights = [
    "Clean, Modular & Maintainable Architecture",
    "High-Performance Web & Flutter Mobile Apps",
    "Secure RESTful APIs & Database Optimization",
    "Agile Sprint Delivery & Production Deployment"
  ];

  const quickInfo = [
    {
      icon: Briefcase,
      label: "Experience",
      value: "1.5+ Yrs @ Digicoders Pvt. Ltd."
    },
    {
      icon: Layers,
      label: "Core Stack",
      value: "MERN Stack, Next.js & Flutter"
    },
    {
      icon: GraduationCap,
      label: "Education",
      value: "B.Tech (IT) – ITM Lucknow"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Lucknow, India (Open Remote)"
    }
  ];

  return (
    <section
      id="about"
      className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-11 border-t border-gray-100"
    >
      {/* Section Header */}
      <ScrollReveal direction="left">
        <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-8">
          <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
            Passionate Engineer <span className="text-emerald-600">Behind the Code</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-[18px] font-normal">
            Full Stack MERN &amp; Flutter Developer focused on clean architecture, smooth UI/UX, and production-ready digital products.
          </p>
        </div>
      </ScrollReveal>

      {/* Full-Width Single Main About Card */}
      <ScrollReveal direction="right" delay={60}>
        <div className="w-full rounded-2xl border border-gray-200/90 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.07)] hover:border-emerald-300 hover:shadow-[0_16px_40px_rgba(4,15,26,0.12)] overflow-hidden transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* LEFT COLUMN: Vivek's Clean Portrait Image */}
            <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[440px] lg:min-h-full bg-gray-100 overflow-hidden group">
              <SkeletonImage
                src="/vivek-about.jpg"
                alt="Vivek Chaurasiya - MERN Stack & Flutter Developer"
                containerClassName="absolute inset-0"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 select-none"
              />
            </div>

            {/* RIGHT COLUMN: Journey, Career Goal, Quick Info & Highlights */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              
              <div className="space-y-5">
                {/* Developer Journey */}
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200/80 text-emerald-700 font-mono font-bold text-xs uppercase tracking-wider">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Developer Journey</span>
                  </div>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    I&apos;m <strong className="text-gray-900 font-semibold">Vivek Chaurasiya</strong>, a <strong className="text-gray-900 font-semibold">MERN Stack &amp; Flutter Developer</strong> with <strong className="text-emerald-700 font-semibold">1.5+ years</strong> of hands-on production experience at <strong className="text-gray-900 font-semibold">Digicoders Private Limited</strong>, building enterprise ERPs, CRMs, and scalable mobile apps.
                  </p>
                </div>

                {/* Career Goal */}
                <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/50 border border-emerald-200/70 space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                    <Target className="w-4 h-4 shrink-0" />
                    <span>Career Goal</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Engineering high-performance web and mobile systems with <strong className="text-gray-800">React, Next.js, Node.js, MongoDB &amp; Flutter</strong> that deliver reliable business value.
                  </p>
                </div>

                {/* Quick Info 2x2 Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {quickInfo.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50/70 border border-gray-200/80 hover:bg-white hover:border-emerald-300 shadow-[0_3px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_22px_rgba(4,15,26,0.10)] transition-all duration-200"
                      >
                        <div className="w-9 h-9 rounded-lg bg-emerald-100/80 text-emerald-700 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono font-semibold text-gray-500 uppercase">
                            {item.label}
                          </div>
                          <div className="text-sm font-bold text-gray-900 mt-0.5 leading-snug">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Core Principles Footer Strip */}
              <div className="pt-5 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {highlights.map((text, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-gray-700">
                      {text}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default AboutSection;
