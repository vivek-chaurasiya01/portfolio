'use client';
import React from 'react';
import {
  Award,
  BadgeCheck,
  Calendar,
  ShieldCheck,
  Trophy,
  Rocket,
  Zap,
  Layers,
  Code2,
  Smartphone,
  Server,
  Globe,
} from 'lucide-react';
import ScrollReveal from './common/ScrollReveal';

const certifications = [
  {
    title: "Full Stack MERN Development Certification",
    issuer: "DigiCoders Technologies Pvt. Ltd.",
    date: "2025",
    type: "Training Certificate",
    icon: Code2,
    description:
      "Intensive 6-month hands-on training mastering MongoDB, Express.js, React.js, Node.js, REST APIs, and production deployment."
  },
  {
    title: "Cross-Platform Mobile App Development (Flutter)",
    issuer: "Technical Skill Credential",
    date: "2025",
    type: "Mobile Engineering",
    icon: Smartphone,
    description:
      "Built responsive Android & iOS applications using Flutter & Dart with clean state management and REST API integration."
  },
  {
    title: "Advanced JavaScript, React.js & Next.js Mastery",
    issuer: "Online Technical Certification",
    date: "2024",
    type: "Frontend Certification",
    icon: Globe,
    description:
      "Deep dive into modern ES6+, asynchronous paradigms, custom hooks, server-side rendering, and Core Web Vitals optimization."
  },
  {
    title: "Node.js, Nest.js & Backend Architecture",
    issuer: "Developer Credential",
    date: "2025",
    type: "Backend Certification",
    icon: Server,
    description:
      "Server-side microservices, modular API design, JWT authentication, and high-concurrency MongoDB & MySQL integration."
  }
];

const achievements = [
  {
    title: "Commercial Web & App Projects Delivered",
    metric: "20+ Shipped",
    icon: Rocket,
    desc: "Successfully engineered and delivered production portals across HRMS/ERP, Healthcare, Cab Booking, CRM, and FinTech domains."
  },
  {
    title: "1.5+ Years Production Sprint Delivery",
    metric: "99.8% On-Time",
    icon: BadgeCheck,
    desc: "Maintained consistent sprint delivery and feature ownership across active client deployments at DigiCoders Technologies."
  },
  {
    title: "Optimized Database Queries & Latency",
    metric: "65% Faster",
    icon: Zap,
    desc: "Refactored MongoDB schemas and applied compound indexing & aggregation pipelines to keep API latency under 120ms."
  },
  {
    title: "Reusable UI Kits & API Boilerplates",
    metric: "Team Impact",
    icon: Layers,
    desc: "Built modular React UI kits and scalable Node.js/Express backend templates adopted across multiple engineering projects."
  }
];

const CertificationsSection = () => {
  return (
    <section
      id="certifications"
      className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-t border-gray-100"
    >
      {/* Section Header */}
      <ScrollReveal direction="right">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            Credentials &amp; Impact
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
            Certifications &amp; <span className="text-emerald-600">Achievements</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-[18px] font-normal">
            Recognized technical milestones, validated skill credentials, and measurable engineering impact.
          </p>
        </div>
      </ScrollReveal>

      {/* Block 1: Technical Certifications (Clean 2x2 Modern Grid) */}
      <div className="mb-12">
        <ScrollReveal direction="left">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[5px] bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">
                  Technical Certifications &amp; Training
                </h3>
                <p className="text-xs text-gray-500 font-mono">Verified Skill Credentials</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-[5px] bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs">
              04 Credentials
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((cert, idx) => {
            const Icon = cert.icon;
            return (
              <ScrollReveal
                key={idx}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 2) * 80}
                className="h-full"
              >
                <div className="h-full group relative p-6 rounded-[5px] border border-gray-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:border-emerald-400 hover:shadow-[0_14px_34px_rgba(4,15,26,0.18)] hover:-translate-y-1 transition-all duration-250 flex flex-col justify-between overflow-hidden">
                  {/* Top Subtle Hover Accent */}
                  <span className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Top Row: Icon + Category + Year */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-[5px] bg-emerald-50 border border-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center shadow-xs transition-colors shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-[5px] bg-gray-50 text-gray-700 border border-gray-200/80 group-hover:bg-emerald-50 group-hover:text-emerald-700 group-hover:border-emerald-200 transition-colors">
                          {cert.type}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-[5px] bg-emerald-50/70 text-emerald-800 border border-emerald-200/70 shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                        {cert.date}
                      </span>
                    </div>

                    {/* Certificate Title */}
                    <h4 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 leading-snug">
                      {cert.title}
                    </h4>

                    {/* Description */}
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">
                      {cert.description}
                    </p>
                  </div>

                  {/* Bottom Verified Issuer Footer */}
                  <div className="pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>{cert.issuer}</span>
                    </div>
                    <span className="text-[11px] font-mono text-gray-400">Verified</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Block 2: Professional Achievements & Impact (4-Card Modern Grid) */}
      <div>
        <ScrollReveal direction="right">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[5px] bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center shadow-sm">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">
                  Professional Achievements &amp; Impact
                </h3>
                <p className="text-xs text-gray-500 font-mono">Production Milestones</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-[5px] bg-gray-100 text-gray-600 border border-gray-200 shadow-xs">
              Engineering Highlights
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((ach, idx) => {
            const Icon = ach.icon;
            return (
              <ScrollReveal
                key={idx}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx * 70}
                className="h-full"
              >
                <div className="h-full group p-6 rounded-[5px] border border-gray-200/90 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:border-emerald-400 hover:shadow-[0_14px_34px_rgba(4,15,26,0.18)] hover:-translate-y-1 transition-all duration-250 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-[5px] bg-emerald-50 border border-emerald-200/80 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center shadow-xs transition-colors shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-[5px] bg-emerald-600 text-white font-mono text-xs font-bold shadow-sm">
                        {ach.metric}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 leading-snug">
                      {ach.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {ach.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
