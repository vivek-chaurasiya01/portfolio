'use client';
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Briefcase,
  Building2,
  MessageSquarePlus,
  Quote,
  Send,
  Star,
  User,
  Users,
  X,
} from 'lucide-react';
import { toast } from 'react-toastify';
import ScrollReveal from './common/ScrollReveal';
import { portfolioApi } from '../lib/api';

const initialForm = {
  name: '',
  role: '',
  company: '',
  reviewerType: 'Client',
  projectName: '',
  rating: 5,
  message: '',
};

function ReviewCard({ review }) {
  const initials = (review.name || 'U')
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
  const isEmployee = review.reviewerType === 'Employee';

  return (
    <div className="w-[310px] sm:w-[370px] shrink-0 rounded-none border border-gray-200/90 hover:border-emerald-400 bg-white p-6 flex flex-col justify-between transition-all duration-300 group shadow-[0_10px_28px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_38px_rgba(5,150,105,0.16)] relative">
      <Quote className="w-8 h-8 text-emerald-100 group-hover:text-emerald-200 transition-colors absolute top-5 right-5 pointer-events-none" />

      <div>
        {/* Top Stars & Reviewer Type Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-gray-100 pr-8">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={starIdx}
                className={`w-4 h-4 ${
                  starIdx < (review.rating || 5)
                    ? 'fill-amber-400 text-amber-500'
                    : 'text-gray-200'
                }`}
              />
            ))}
          </div>

          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-none text-[11px] font-mono font-bold border ${
              isEmployee
                ? 'bg-sky-50 text-sky-800 border-sky-200'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}
          >
            {isEmployee ? (
              <Users className="w-3 h-3" />
            ) : (
              <Briefcase className="w-3 h-3" />
            )}
            <span>{review.reviewerType || 'Client'}</span>
          </span>
        </div>

        {/* Project / Area Tag */}
        {review.projectName && (
          <div className="mb-3">
            <span className="inline-block px-2.5 py-0.5 rounded-none bg-gray-50 border border-gray-200 text-[11px] font-mono font-bold text-gray-700">
              {review.projectName}
            </span>
          </div>
        )}

        {/* Review Message */}
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-5 line-clamp-4">
          &ldquo;{review.message}&rdquo;
        </p>
      </div>

      {/* Author Info Footer */}
      <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
        <div className="w-10 h-10 rounded-none bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
          {initials}
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-gray-900 truncate">
            {review.name}
          </h4>
          <p className="text-xs text-gray-500 truncate">
            {review.role || 'Client'}
            {review.company ? ` • ${review.company}` : ''}
          </p>
        </div>
      </div>
    </div>
  );
}

const TestimonialsSection = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    portfolioApi
      .getReviews()
      .then((res) => {
        if (!active) return;
        setReviews(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load reviews');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalOpen(false);
    };

    if (modalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      toast.error('Please enter your Name and Review message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await portfolioApi.submitReview({
        name: form.name.trim(),
        role: form.role.trim(),
        company: form.company.trim(),
        reviewerType: form.reviewerType,
        projectName: form.projectName.trim(),
        rating: form.rating,
        message: form.message.trim(),
      });
      toast.success(
        res.message ||
          'Thank you! Your review has been submitted for Admin approval.'
      );
      setForm(initialForm);
      setModalOpen(false);
    } catch (err) {
      toast.error(err.message || 'Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const marqueeItems =
    reviews.length >= 3 ? [...reviews, ...reviews] : reviews;

  return (
    <section
      id="reviews"
      className="scroll-mt-24 relative z-10 w-full py-8 lg:py-11 border-t border-gray-100"
    >
      {/* Centered Header + Write Review CTA */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <ScrollReveal direction="left">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
              Client &amp; Team Say
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
              What <span className="text-emerald-600">Clients &amp; Team</span> Say
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-5">
              Verified feedback from clients, founders, and team colleagues. Worked with Vivek? Share your review below!
            </p>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-none bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>
        </ScrollReveal>
      </div>

      {/* Full-Width Right-to-Left Auto-Scrolling Marquee */}
      {loading ? (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-60 rounded-none border border-gray-200 bg-white p-6 space-y-4 shadow-xs"
              >
                <div className="flex justify-between">
                  <div className="h-5 w-24 skeleton-shimmer" />
                  <div className="h-5 w-20 skeleton-shimmer" />
                </div>
                <div className="space-y-2 pt-2">
                  <div className="h-3.5 w-full skeleton-shimmer" />
                  <div className="h-3.5 w-11/12 skeleton-shimmer" />
                  <div className="h-3.5 w-3/4 skeleton-shimmer" />
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 skeleton-shimmer" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-4 w-1/2 skeleton-shimmer" />
                    <div className="h-3 w-2/3 skeleton-shimmer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : error ? (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="rounded-none border border-rose-200 bg-rose-50 p-8 text-center text-sm font-medium text-rose-700">
            {error}
          </div>
        </div>
      ) : reviews.length === 0 ? (
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="rounded-none border border-gray-200 bg-white p-10 text-center space-y-3">
            <p className="text-sm text-gray-500">No approved reviews yet.</p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Be the First to Review</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="relative w-full overflow-hidden py-2">
          {/* Left & Right Soft Edge Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#fcfefd] via-[#fcfefd]/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#fcfefd] via-[#fcfefd]/80 to-transparent z-10" />

          <div
            className={
              reviews.length >= 3
                ? 'animate-marquee gap-5 px-4'
                : 'flex flex-wrap justify-center gap-5 px-4'
            }
          >
            {marqueeItems.map((review, idx) => (
              <ReviewCard
                key={`${review._id || 'rev'}-${idx}`}
                review={review}
              />
            ))}
          </div>
        </div>
      )}

      {/* Submit Review Modal (Client or Employee -> Pending Admin Approval) */}
      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/65 backdrop-blur-sm p-4"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-gray-200 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-emerald-50/70 border-b border-emerald-100 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                    Share Your Experience
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 leading-snug">
                    Write a Client / Team Review
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close review modal"
                  className="w-8 h-8 rounded-md bg-white border border-gray-200 text-gray-600 hover:text-gray-900 flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Reviewer Type Selector */}
                <div>
                  <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                    I am a *
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Client', 'Employee'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, reviewerType: type }))}
                        className={`py-2.5 px-3 rounded-md border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                          form.reviewerType === type
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-400'
                        }`}
                      >
                        {type === 'Employee' ? (
                          <Users className="w-4 h-4" />
                        ) : (
                          <Briefcase className="w-4 h-4" />
                        )}
                        <span>{type === 'Employee' ? 'Employee / Teammate' : 'Client / Founder'}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Enter your name"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                      Role / Designation
                    </label>
                    <input
                      type="text"
                      value={form.role}
                      onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                      placeholder={form.reviewerType === 'Employee' ? 'Full Stack Developer' : 'Founder / Manager'}
                      className="w-full px-3.5 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                      Company / Organization
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                        placeholder="Company name"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                      Project / Team Context
                    </label>
                    <input
                      type="text"
                      value={form.projectName}
                      onChange={(e) => setForm((p) => ({ ...p, projectName: e.target.value }))}
                      placeholder="e.g. Kwik Cab, CRM, HRMS"
                      className="w-full px-3.5 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm"
                    />
                  </div>
                </div>

                {/* Star Rating Picker */}
                <div>
                  <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                    Rating *
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, rating: star }))}
                        className="p-1 cursor-pointer transition-transform hover:scale-110"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= form.rating
                              ? 'fill-amber-400 text-amber-500'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-mono font-bold text-gray-600 ml-2">
                      {form.rating} / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Share your experience working with Vivek..."
                    className="w-full px-3.5 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 outline-none text-sm resize-none"
                  />
                </div>

                <p className="text-[11px] text-gray-500 font-mono">
                  Note: Submitted reviews go to the Admin Panel and appear live once approved.
                </p>

                <div className="pt-1 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                  >
                    <span>{submitting ? 'Submitting...' : 'Submit Review'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default TestimonialsSection;
