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
      className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-t border-gray-100"
    >
      <ScrollReveal direction="left">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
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
            <div key={i} className="h-72 rounded-xl border border-gray-200 bg-white animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-8 text-center text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : blogs.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
          No published articles yet. Publish a blog from the Admin Panel to display it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog, idx) => (
            <ScrollReveal
              key={blog._id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 3) * 70}
              className="h-full flex"
            >
              <Link
                href={`/blog/${blog.slug}`}
                className="w-full rounded-xl border border-gray-200 hover:border-emerald-400 bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(5,150,105,0.14)] hover:-translate-y-1"
              >
                <div>
                  <div className="h-44 w-full bg-gray-100 relative overflow-hidden border-b border-gray-100">
                    {blog.coverImage ? (
                      <img
                        src={resolveAssetUrl(blog.coverImage)}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-emerald-700 bg-emerald-50">
                        <BookOpen className="w-8 h-8" />
                      </div>
                    )}
                    <span className="absolute top-3 left-3 text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-white/95 text-emerald-700 border border-emerald-200">
                      {blog.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {blog.readTime}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-emerald-600" />
                      {blog.views || 0}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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
