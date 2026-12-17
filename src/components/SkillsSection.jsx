'use client';
import React from 'react';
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

const skillsList = [
  {
    name: "React.js",
    category: "UI Library",
    icon: SiReact,
    color: "#087EA4",
    bg: "bg-sky-50",
  },
  {
    name: "Next.js",
    category: "Full Stack Framework",
    icon: SiNextdotjs,
    color: "#0F172A",
    bg: "bg-slate-100",
  },
  {
    name: "Node.js",
    category: "Backend Runtime",
    icon: SiNodedotjs,
    color: "#339933",
    bg: "bg-emerald-50",
  },
  {
    name: "Express.js",
    category: "Backend Framework",
    icon: SiExpress,
    color: "#0F172A",
    bg: "bg-gray-100",
  },
  {
    name: "Nest.js",
    category: "Enterprise Backend",
    icon: SiNestjs,
    color: "#E0234E",
    bg: "bg-rose-50",
  },
  {
    name: "MongoDB",
    category: "NoSQL Document DB",
    icon: SiMongodb,
    color: "#47A248",
    bg: "bg-green-50",
  },
  {
    name: "Flutter",
    category: "Cross-Platform App",
    icon: SiFlutter,
    color: "#02569B",
    bg: "bg-blue-50",
  },
  {
    name: "Dart",
    category: "Mobile Language",
    icon: SiDart,
    color: "#0175C2",
    bg: "bg-sky-50",
  },
  {
    name: "JavaScript",
    category: "Core Language",
    icon: SiJavascript,
    color: "#CA8A04",
    bg: "bg-yellow-50",
  },
  {
    name: "Tailwind CSS",
    category: "Modern Styling",
    icon: SiTailwindcss,
    color: "#06B6D4",
    bg: "bg-cyan-50",
  },
  {
    name: "HTML5",
    category: "Semantic Markup",
    icon: SiHtml5,
    color: "#E34F26",
    bg: "bg-orange-50",
  },
  {
    name: "CSS3",
    category: "Layout & Effects",
    icon: FaCss3Alt,
    color: "#1572B6",
    bg: "bg-blue-50",
  },
  {
    name: "Bootstrap",
    category: "Responsive UI Kit",
    icon: SiBootstrap,
    color: "#7952B3",
    bg: "bg-purple-50",
  },
  {
    name: "REST APIs",
    category: "API Architecture",
    icon: TbApi,
    color: "#059669",
    bg: "bg-emerald-50",
  },
  {
    name: "Socket.io",
    category: "Real-Time Engine",
    icon: SiSocketdotio,
    color: "#0F172A",
    bg: "bg-slate-100",
  },
  {
    name: "MySQL",
    category: "Relational Database",
    icon: SiMysql,
    color: "#4479A1",
    bg: "bg-sky-50",
  },
  {
    name: "Git",
    category: "Version Control",
    icon: SiGit,
    color: "#F05032",
    bg: "bg-red-50",
  },
  {
    name: "GitHub",
    category: "Code Collaboration",
    icon: SiGithub,
    color: "#181717",
    bg: "bg-gray-100",
  },
];

const SkillsSection = () => {
  const handleSkillClick = (skill) => {
    toast.info(`${skill.name} • ${skill.category} ⚡`);
  };

  // 2 balanced marquee rows (9 skills per row) moving in opposite directions
  const sliderRows = [
    { items: skillsList.slice(0, 9), reverse: false },
    { items: skillsList.slice(9, 18), reverse: true },
  ];

  return (
    <section
      id="skills"
      className="scroll-mt-24 relative z-10 w-full py-7 lg:py-10 bg-emerald-50/25 border-t border-gray-100"
    >
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollReveal direction="right">
          <div className="text-center max-w-2xl mx-auto mb-5 lg:mb-6">
            <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
              Our Tech Stack
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-2.5">
              Technologies &amp; <span className="text-emerald-600">Tools</span> I Work With
            </h2>
            <p className="text-gray-600 text-base sm:text-[18px] font-normal">
              Leveraging modern, battle-tested frameworks, backend architectures, and mobile tools to build high-performance software.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Edge-to-Edge Clean Horizontal Marquee Rows */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Soft Fade Overlays */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#f6fbf9] via-[#f6fbf9]/80 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#f6fbf9] via-[#f6fbf9]/80 to-transparent z-10" />

        <div className="space-y-1.5 sm:space-y-2">
          {sliderRows.map((row, rIdx) => {
            const trackItems = [...row.items, ...row.items, ...row.items, ...row.items];
            return (
              <ScrollReveal
                key={rIdx}
                direction={row.reverse ? 'right' : 'left'}
                delay={rIdx * 70}
              >
                <div className="overflow-hidden py-1">
                  <div
                    className={`gap-3 ${
                      row.reverse ? 'animate-marquee-reverse' : 'animate-marquee'
                    }`}
                  >
                    {trackItems.map((skill, idx) => {
                      const Icon = skill.icon;
                      return (
                        <button
                          key={`${rIdx}-${skill.name}-${idx}`}
                          type="button"
                          onClick={() => handleSkillClick(skill)}
                          className="shrink-0 min-w-[200px] sm:min-w-[225px] group flex items-center gap-3.5 px-4 py-3.5 rounded-md border border-gray-200/75 bg-white shadow-[0_3px_14px_rgba(15,23,42,0.04)] hover:border-emerald-400 hover:shadow-[0_8px_22px_rgba(5,150,105,0.12)] hover:-translate-y-0.5 transition-all duration-200 text-left cursor-pointer"
                        >
                          {/* Small Clean Icon Box */}
                          <div
                            className={`w-10 h-10 rounded-md ${skill.bg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
                          >
                            <Icon className="w-5 h-5" style={{ color: skill.color }} />
                          </div>

                          {/* Title & Short Clean Subtitle */}
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 leading-snug truncate transition-colors">
                              {skill.name}
                            </h3>
                            <p className="text-[11px] font-medium text-gray-500 leading-tight truncate mt-0.5">
                              {skill.category}
                            </p>
                          </div>
                        </button>
                      );
                    })}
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

export default SkillsSection;
