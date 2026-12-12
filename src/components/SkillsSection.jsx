'use client';
import React, { useState } from 'react';
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiFlutter,
  SiDart,
  SiSocketdotio,
  SiMysql,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa6';
import { TbApi } from 'react-icons/tb';
import { toast } from 'react-toastify';
import ScrollReveal from './common/ScrollReveal';

const filterGroups = ['All', 'Frontend', 'Backend', 'Mobile', 'Database & Tools'];

const skillsList = [
  {
    name: "React.js",
    category: "Frontend",
    group: "Frontend",
    icon: SiReact,
    color: "#087EA4",
    bg: "bg-sky-50",
  },
  {
    name: "Next.js",
    category: "Full Stack",
    group: "Frontend",
    icon: SiNextdotjs,
    color: "#0F172A",
    bg: "bg-slate-100",
  },
  {
    name: "Node.js",
    category: "Backend",
    group: "Backend",
    icon: SiNodedotjs,
    color: "#339933",
    bg: "bg-emerald-50",
  },
  {
    name: "Express.js",
    category: "Backend",
    group: "Backend",
    icon: SiExpress,
    color: "#0F172A",
    bg: "bg-gray-100",
  },
  {
    name: "Nest.js",
    category: "Backend",
    group: "Backend",
    icon: SiNestjs,
    color: "#E0234E",
    bg: "bg-rose-50",
  },
  {
    name: "MongoDB",
    category: "Database",
    group: "Database & Tools",
    icon: SiMongodb,
    color: "#47A248",
    bg: "bg-green-50",
  },
  {
    name: "Flutter",
    category: "Mobile App",
    group: "Mobile",
    icon: SiFlutter,
    color: "#02569B",
    bg: "bg-blue-50",
  },
  {
    name: "Dart",
    category: "Mobile Lang",
    group: "Mobile",
    icon: SiDart,
    color: "#0175C2",
    bg: "bg-sky-50",
  },
  {
    name: "JavaScript",
    category: "Language",
    group: "Frontend",
    icon: SiJavascript,
    color: "#CA8A04",
    bg: "bg-yellow-50",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    group: "Frontend",
    icon: SiTailwindcss,
    color: "#06B6D4",
    bg: "bg-cyan-50",
  },
  {
    name: "HTML5",
    category: "Markup",
    group: "Frontend",
    icon: SiHtml5,
    color: "#E34F26",
    bg: "bg-orange-50",
  },
  {
    name: "CSS3",
    category: "Styling",
    group: "Frontend",
    icon: FaCss3Alt,
    color: "#1572B6",
    bg: "bg-blue-50",
  },
  {
    name: "Bootstrap",
    category: "UI Framework",
    group: "Frontend",
    icon: SiBootstrap,
    color: "#7952B3",
    bg: "bg-purple-50",
  },
  {
    name: "REST APIs",
    category: "Architecture",
    group: "Backend",
    icon: TbApi,
    color: "#059669",
    bg: "bg-emerald-50",
  },
  {
    name: "Socket.io",
    category: "Real-Time",
    group: "Backend",
    icon: SiSocketdotio,
    color: "#0F172A",
    bg: "bg-slate-100",
  },
  {
    name: "MySQL",
    category: "Database",
    group: "Database & Tools",
    icon: SiMysql,
    color: "#4479A1",
    bg: "bg-sky-50",
  },
  {
    name: "Git",
    category: "Version Control",
    group: "Database & Tools",
    icon: SiGit,
    color: "#F05032",
    bg: "bg-red-50",
  },
  {
    name: "GitHub",
    category: "Collaboration",
    group: "Database & Tools",
    icon: SiGithub,
    color: "#181717",
    bg: "bg-gray-100",
  },
];

const SkillsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredSkills =
    activeFilter === 'All'
      ? skillsList
      : skillsList.filter((skill) => skill.group === activeFilter);

  const handleSkillClick = (skill) => {
    toast.info(`${skill.name} • ${skill.category} ⚡`);
  };

  // Split 18 skills into 3 balanced slider lines (6 skills per line)
  const sliderRows = [
    { items: skillsList.slice(0, 6), reverse: false },
    { items: skillsList.slice(6, 12), reverse: true },
    { items: skillsList.slice(12, 18), reverse: false },
  ];

  const renderSkillCard = (skill, key, cardWidthClass = 'w-40 sm:w-48 shrink-0') => {
    const Icon = skill.icon;
    return (
      <button
        key={key}
        type="button"
        onClick={() => handleSkillClick(skill)}
        className={`${cardWidthClass} group relative p-5 rounded-xl border border-gray-200/80 bg-white shadow-[0_6px_20px_rgba(15,23,42,0.05)] hover:border-emerald-400 hover:shadow-[0_14px_30px_rgba(5,150,105,0.14)] hover:-translate-y-1 transition-all duration-250 flex flex-col items-center justify-between text-center cursor-pointer overflow-hidden`}
      >
        {/* Top Subtle Hover Accent Line */}
        <span className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Brand Icon Box */}
        <div
          className={`w-12 h-12 rounded-xl ${skill.bg} border border-white shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon className="w-6 h-6" style={{ color: skill.color }} />
        </div>

        {/* Tech Title & Category Pill */}
        <div className="mt-3.5 w-full flex flex-col items-center">
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
            {skill.name}
          </h3>

          <span className="mt-1.5 inline-block px-2.5 py-0.5 rounded-full bg-gray-50 border border-gray-200/80 text-[10px] font-mono font-semibold text-gray-500 group-hover:bg-emerald-50 group-hover:text-emerald-700 group-hover:border-emerald-200 transition-colors">
            {skill.category}
          </span>
        </div>

        {/* Bottom Minimal Accent Indicator */}
        <div className="mt-3.5 h-0.5 w-7 rounded-full bg-gray-200 group-hover:w-12 group-hover:bg-emerald-500 transition-all duration-300" />
      </button>
    );
  };

  return (
    <section
      id="skills"
      className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-t border-gray-100"
    >
      {/* Section Header */}
      <ScrollReveal direction="right">
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
            Technologies &amp; <span className="text-emerald-600">Tools</span> I Work With
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Every core technology I use to architect scalable web portals, backend APIs, and cross-platform mobile applications.
          </p>
        </div>
      </ScrollReveal>

      {/* Modern Filter Tabs */}
      <ScrollReveal direction="left" delay={50}>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {filterGroups.map((group) => {
            const count =
              group === 'All'
                ? skillsList.length
                : skillsList.filter((s) => s.group === group).length;
            const isActive = activeFilter === group;

            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveFilter(group)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-[0_6px_18px_rgba(5,150,105,0.22)]'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-emerald-400 hover:text-emerald-700 shadow-xs'
                }`}
              >
                <span>{group}</span>
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* View 1: "All" -> 3-Line Bidirectional Infinite Marquee Slider */}
      {activeFilter === 'All' ? (
        <div className="relative space-y-2 overflow-hidden">
          {/* Subtle Left & Right Edge Fade Overlays */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

          {sliderRows.map((row, rIdx) => {
            // Duplicate 4x (2 sets per -50% loop) so there is never a blank gap even on ultrawide monitors
            const trackItems = [...row.items, ...row.items, ...row.items, ...row.items];
            return (
              <ScrollReveal
                key={rIdx}
                direction={row.reverse ? 'right' : 'left'}
                delay={rIdx * 80}
              >
                <div className="overflow-hidden py-2.5">
                  <div
                    className={`gap-4 sm:gap-5 ${
                      row.reverse ? 'animate-marquee-reverse' : 'animate-marquee'
                    }`}
                  >
                    {trackItems.map((skill, idx) =>
                      renderSkillCard(skill, `${rIdx}-${skill.name}-${idx}`)
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      ) : (
        /* View 2: Filtered Category Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {filteredSkills.map((skill, idx) => (
            <ScrollReveal
              key={`${activeFilter}-${skill.name}`}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 6) * 45}
              className="h-full"
            >
              {renderSkillCard(skill, skill.name, 'w-full h-full')}
            </ScrollReveal>
          ))}
        </div>
      )}
    </section>
  );
};

export default SkillsSection;
