'use client';
import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './common/TechIcons';
import { toast } from 'react-toastify';
import ScrollReveal from './common/ScrollReveal';
import { portfolioApi, resolveAssetUrl } from '../lib/api';

const categories = ["All", "Website", "Software", "App"];

const RecentWorkSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let active = true;
    portfolioApi
      .getProjects()
      .then((res) => {
        if (!active) return;
        setProjects(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load projects');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((proj) => proj.category === activeCategory);

  const handleOpenLink = (url, label, title) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      toast.info(`Opening ${label} for ${title}`);
    } else {
      toast.info(`${label} link coming soon for ${title}`);
    }
  };

  return (
    <section id="projects" className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 border-t border-gray-100">
        {/* Section Header */}
        <ScrollReveal direction="right">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
              Featured Projects
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2">
              Featured <span className="text-emerald-600">Projects</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Production applications engineered with clean code architecture, live deployment links, and accessible source code repositories.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Tabs: All, Website, Software, App */}
        <ScrollReveal direction="left" delay={60}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-md text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-400 hover:text-emerald-700 hover:bg-white shadow-sm"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 rounded-lg border border-gray-200 bg-white animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-8 text-center text-sm font-medium text-rose-700">
            {error}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
            No projects found{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}. Add projects from the Admin Panel to display them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj, idx) => (
              <ScrollReveal
                key={`${activeCategory}-${proj._id || idx}`}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 3) * 80}
                className="h-full flex"
              >
                <div
                  className="w-full rounded-lg border border-gray-200 hover:border-emerald-400 bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-[0_8px_25px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_36px_rgba(5,150,105,0.16)] hover:-translate-y-1"
                >
                <div>
                  {/* Project Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100 border-b border-gray-100">
                    <img
                      src={resolveAssetUrl(proj.image)}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-white/95 text-emerald-700 border border-emerald-200 shadow-sm">
                      {proj.category}
                    </span>
                  </div>

                  <div className="p-6 pb-0">
                    {/* Tag & ID */}
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {proj.tag || proj.category}
                      </span>
                      <span className="text-xs font-mono font-bold text-gray-400">
                        {String(idx + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black text-gray-900 group-hover:text-emerald-700 transition-colors mb-2 font-['Roboto',sans-serif]">
                      {proj.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-5">
                      {proj.description}
                    </p>

                    {/* Tech Stack Pills */}
                    {proj.techStack?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {proj.techStack.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 rounded bg-gray-50 border border-gray-200 text-[11px] font-mono font-bold text-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons: Live Demo + GitHub */}
                <div className="grid grid-cols-2 gap-2.5 p-6 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => handleOpenLink(proj.liveDemo, 'Live Demo', proj.title)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all cursor-pointer shadow-sm hover:shadow"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenLink(proj.github, 'GitHub Repository', proj.title)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded text-xs font-bold text-gray-800 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-600 hover:text-emerald-700 border border-gray-200 transition-all cursor-pointer shadow-sm"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </button>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        )}
    </section>
  );
};

export default RecentWorkSection;
