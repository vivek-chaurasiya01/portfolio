'use client';
import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
  X,
} from 'lucide-react';
import { toast } from 'react-toastify';
import ScrollReveal from './common/ScrollReveal';
import { portfolioApi, resolveAssetUrl } from '../lib/api';

const categories = ["All", "Website", "Software", "App"];
const PROJECTS_STEP = 6;

const RecentWorkSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PROJECTS_STEP);
  const [selectedProject, setSelectedProject] = useState(null);
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [booking, setBooking] = useState(false);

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

  // Close modal on Escape key & lock body scroll when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((proj) => proj.category === activeCategory);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = filteredProjects.length > visibleCount;
  const remainingCount = Math.max(0, filteredProjects.length - visibleCount);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setVisibleCount(PROJECTS_STEP);
  };

  const handleDemoChange = (e) => {
    setDemoForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBookDemoSubmit = async (e) => {
    e.preventDefault();
    if (!demoForm.name.trim() || !demoForm.email.trim() || !demoForm.phone.trim()) {
      toast.error('Please fill in Name, Email, and Mobile Number.');
      return;
    }

    setBooking(true);
    try {
      const userMsg = demoForm.message.trim();
      await portfolioApi.bookDemo({
        name: demoForm.name.trim(),
        email: demoForm.email.trim(),
        phone: demoForm.phone.trim(),
        message: userMsg
          ? `[Project Demo: ${selectedProject}] ${userMsg}`
          : `[Project Demo: ${selectedProject}] Interested in a live demo.`,
      });
      toast.success(`Demo booked for "${selectedProject}"! I will contact you soon. 🚀`);
      setDemoForm({ name: '', email: '', phone: '', message: '' });
      setSelectedProject(null);
    } catch (err) {
      toast.error(err.message || 'Failed to book demo. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  return (
    <section
      id="projects"
      className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-11 border-t border-gray-100"
    >
      {/* Section Header */}
      <ScrollReveal direction="right">
        <div className="text-center max-w-2xl mx-auto mb-5">
          <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            Featured Projects
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
            Featured <span className="text-emerald-600">Projects</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Production applications engineered with clean code architecture, live deployment links, and accessible source code repositories.
          </p>
        </div>
      </ScrollReveal>

      {/* Filter Tabs: All, Website, Software, App */}
      <ScrollReveal direction="left" delay={60}>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6 lg:mb-8">
          {categories.map((cat) => {
            const count = cat === 'All'
              ? projects.length
              : projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2 rounded-none text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  activeCategory === cat
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-400 hover:text-emerald-700 hover:bg-white shadow-sm"
                }`}
              >
                {cat}{!loading && projects.length > 0 ? ` (${count})` : ''}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-80 rounded-none border border-gray-200 bg-white animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-none border border-rose-200 bg-rose-50 p-8 text-center text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-none border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
          No projects found{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}. Add projects from the Admin Panel to display them here.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((proj, idx) => (
            <ScrollReveal
              key={`${activeCategory}-${proj._id || idx}`}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 3) * 80}
              className="h-full flex"
            >
              <div
                className="w-full rounded-none border border-gray-200/90 hover:border-emerald-400 bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-[0_10px_30px_rgba(15,23,42,0.10)] hover:shadow-[0_18px_42px_rgba(5,150,105,0.18)] hover:-translate-y-1"
              >
                <div>
                  {/* Framed Image Section (matching Services card) */}
                  <div className="p-3.5 pb-0">
                    <div className="relative aspect-[16/9] w-full rounded-none overflow-hidden bg-slate-100 border border-gray-200/80 shadow-[0_6px_16px_rgba(15,23,42,0.08)]">
                      {proj.image ? (
                        <img
                          src={resolveAssetUrl(proj.image)}
                          alt={proj.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-slate-100 flex flex-col items-center justify-center gap-2 text-emerald-700">
                          <FolderGit2 className="w-8 h-8" />
                          <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 text-center line-clamp-1">
                            {proj.title}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 pt-5 pb-4">
                    {/* Category, Tag & Index Row */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-none bg-emerald-600 text-white">
                          {proj.category}
                        </span>
                        {proj.tag && proj.tag !== proj.category && (
                          <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-none bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {proj.tag}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono font-bold text-gray-400 shrink-0">
                        {String(idx + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Icon Box + Title */}
                    <div className="flex items-start gap-2.5 pb-3 mb-3 border-b border-gray-100">
                      <div className="w-9 h-9 rounded-none bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors mt-0.5">
                        <FolderGit2 className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2">
                        {proj.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {proj.description}
                    </p>

                    {/* Tech Stack Pills */}
                    {proj.techStack?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {proj.techStack.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-0.5 rounded-none bg-gray-50 border border-gray-200 text-[11px] font-mono font-bold text-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Action Bar: Single Book Demo Button */}
                <div className="p-6 pt-4 border-t border-gray-100 bg-gray-50/40">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-600 hover:text-white border border-emerald-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
          </div>

          {/* Show More / Show Less Controls */}
          {(hasMore || visibleCount > PROJECTS_STEP) && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {hasMore && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PROJECTS_STEP)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-none text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 border border-emerald-600 shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <span>
                    Show More Projects ({Math.min(PROJECTS_STEP, remainingCount)} more of {remainingCount} left)
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              )}

              {visibleCount > PROJECTS_STEP && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(PROJECTS_STEP)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-none text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-600 hover:text-white border border-emerald-200 hover:border-emerald-600 shadow-xs transition-all cursor-pointer"
                >
                  <span>Show Less</span>
                  <ChevronUp className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </>
      )}

      {/* Book Demo Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-emerald-50/70 border-b border-emerald-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                  Book Project Demo
                </span>
                <h3 className="text-lg font-bold text-gray-900 leading-snug">
                  {selectedProject}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-md bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleBookDemoSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Your Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="name"
                    value={demoForm.name}
                    onChange={handleDemoChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors"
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
                    name="email"
                    value={demoForm.email}
                    onChange={handleDemoChange}
                    required
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    name="phone"
                    value={demoForm.phone}
                    onChange={handleDemoChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Message (Optional)
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <textarea
                    name="message"
                    rows={3}
                    value={demoForm.message}
                    onChange={handleDemoChange}
                    placeholder={`Want to see a live walkthrough of ${selectedProject}...`}
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="flex-1 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={booking}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>{booking ? 'Booking...' : 'Book Demo'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default RecentWorkSection;
