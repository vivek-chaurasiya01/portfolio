'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Eye } from 'lucide-react';
import ScrollReveal from './common/ScrollReveal';
import { portfolioApi, resolveAssetUrl } from '../lib/api';

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    portfolioApi
      .getBlogs({ status: 'published', limit: 6 })
      .then((res) => {
        if (active) setBlogs(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load articles');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="blogs"
      className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-8 lg:py-11 border-t border-gray-100"
    >
      <ScrollReveal direction="left">
        <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-8">
          <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            Technical Blog
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
            Latest <span className="text-emerald-600">Articles</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Engineering notes, MERN stack tutorials, and architecture deep-dives.
          </p>
        </div>
      </ScrollReveal>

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
      ) : blogs.length === 0 ? (
        <div className="rounded-none border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
          No published articles yet. Publish a blog from the Admin Panel to display it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, idx) => (
            <ScrollReveal
              key={blog._id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 3) * 80}
              className="h-full flex"
            >
              <Link
                href={`/blog/${blog.slug}`}
                className="w-full rounded-none border border-gray-200/90 hover:border-emerald-400 bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-[0_10px_30px_rgba(15,23,42,0.10)] hover:shadow-[0_18px_42px_rgba(5,150,105,0.18)] hover:-translate-y-1"
              >
                <div>
                  {/* Framed Image Section (matching Services card) */}
                  <div className="p-3.5 pb-0">
                    <div className="relative aspect-[16/9] w-full rounded-none overflow-hidden bg-slate-100 border border-gray-200/80 shadow-[0_6px_16px_rgba(15,23,42,0.08)]">
                      {blog.coverImage ? (
                        <img
                          src={resolveAssetUrl(blog.coverImage)}
                          alt={blog.title}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-slate-100 flex flex-col items-center justify-center gap-2 text-emerald-700">
                          <BookOpen className="w-8 h-8" />
                          <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 text-center line-clamp-1">
                            {blog.category || 'Article'}
                          </span>
                        </div>
                      )}
                      {blog.category && (
                        <span className="absolute top-2.5 left-2.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded-none bg-white/95 text-emerald-700 border border-emerald-200 shadow-xs">
                          {blog.category}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 pt-5 pb-4">
                    <div className="flex items-start gap-2.5 pb-3 mb-3 border-b border-gray-100">
                      <div className="w-9 h-9 rounded-none bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors mt-0.5">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors leading-snug line-clamp-2">
                        {blog.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {blog.excerpt}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{blog.readTime}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{blog.views || 0} views</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="p-6 pt-4 border-t border-gray-100 bg-gray-50/40">
                  <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white border border-emerald-200 group-hover:border-emerald-600 shadow-xs group-hover:shadow-md transition-all">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      )}
    </section>
  );
};

export default BlogSection;
