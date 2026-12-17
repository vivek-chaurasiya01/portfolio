'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, ChevronDown, Clock, ExternalLink, Eye, HelpCircle, User } from 'lucide-react';
import { portfolioApi, resolveAssetUrl } from '../../../lib/api';
import { SkeletonImage } from '../../../components/common/SkeletonImage';

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!slug) return;
    let active = true;

    portfolioApi
      .getBlogBySlug(slug)
      .then((res) => {
        if (active) setBlog(res.data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Article not found');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-6">
        <div className="h-5 w-32 skeleton-shimmer" />
        <div className="space-y-3">
          <div className="h-6 w-44 skeleton-shimmer" />
          <div className="h-10 w-3/4 skeleton-shimmer" />
        </div>
        <div className="aspect-[16/9] max-h-[420px] w-full skeleton-shimmer border border-gray-200" />
        <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-3">
          <div className="h-4 w-full skeleton-shimmer" />
          <div className="h-4 w-11/12 skeleton-shimmer" />
          <div className="h-4 w-4/5 skeleton-shimmer" />
          <div className="h-4 w-full skeleton-shimmer" />
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Article Not Found</h1>
        <p className="text-sm text-gray-600">{error || 'The requested article could not be loaded.'}</p>
        <Link
          href="/#blogs"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-8 py-10 lg:py-14 space-y-8">
      <Link
        href="/#blogs"
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-700 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Articles</span>
      </Link>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
            {blog.category}
          </span>
          <span className="inline-flex items-center gap-1 text-gray-500">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            {blog.readTime}
          </span>
          <span className="inline-flex items-center gap-1 text-gray-500">
            <Eye className="w-3.5 h-3.5 text-emerald-600" />
            {blog.views || 0} views
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
          {blog.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-4 border-b border-gray-200 text-xs sm:text-sm text-gray-600">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-semibold text-gray-800">
              <User className="w-4 h-4 text-emerald-600" />
              {blog.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-600" />
              {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
            </span>
          </div>

          {blog.externalLink && (
            <a
              href={blog.externalLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-700 font-bold hover:underline"
            >
              <span>Reference Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </header>

      {blog.coverImage && (
        <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 aspect-[16/9] max-h-[460px]">
          <SkeletonImage
            src={resolveAssetUrl(blog.coverImage)}
            alt={blog.title}
            priority
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div
        className="blog-content bg-white rounded-2xl border border-gray-200 p-6 sm:p-10 text-gray-800 text-base leading-relaxed shadow-xs"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      {/* FAQs Section */}
      {blog.faqs?.length > 0 && (
        <section className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {blog.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-gray-200 overflow-hidden bg-gray-50/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left font-bold text-sm sm:text-base text-gray-900 hover:text-emerald-700 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-emerald-600 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {blog.tags?.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-mono font-bold text-gray-500">Tags:</span>
          {blog.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-md bg-gray-100 border border-gray-200 text-xs font-mono font-semibold text-gray-700"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
