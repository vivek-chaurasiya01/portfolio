'use client';
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Layers,
  CheckCircle2,
  ArrowRight,
  X,
  User,
  Mail,
  Phone,
  MessageSquare,
  Send
} from 'lucide-react';
import { toast } from 'react-toastify';
import ScrollReveal from './common/ScrollReveal';
import { CardSkeletonGrid, SkeletonImage } from './common/SkeletonImage';
import SectionCard from './common/SectionCard';
import { portfolioApi, resolveAssetUrl } from '../lib/api';

const ServicesSection = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    portfolioApi
      .getServices()
      .then((res) => {
        if (!active) return;
        setServices(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load services');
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
      if (e.key === 'Escape') setSelectedService(null);
    };

    if (selectedService) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService]);

  const handleOpenModal = (serviceTitle) => {
    setSelectedService(serviceTitle);
  };

  const handleCloseModal = () => {
    setSelectedService(null);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim() || !formData.message.trim()) {
      toast.error("Please fill in Name, Email, Mobile, and Message!");
      return;
    }

    setSubmitting(true);
    try {
      await portfolioApi.bookDemo({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.mobile.trim(),
        message: `[Service Request: ${selectedService}] ${formData.message.trim()}`,
      });
      toast.success(`Request sent for "${selectedService}"! I will contact you soon. 🚀`);
      setFormData({ name: '', email: '', mobile: '', message: '' });
      setSelectedService(null);
    } catch (err) {
      toast.error(err.message || "Failed to send request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SectionCard id="services">
      {/* Section Header */}
      <ScrollReveal direction="left">
        <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-8">
          <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            Services
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
            Specialized <span className="text-emerald-600">Services</span> Offered
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Professional engineering services designed to turn complex business logic into high-performing digital software.
          </p>
        </div>
      </ScrollReveal>

      {/* Services Cards Grid */}
      {loading ? (
        <CardSkeletonGrid count={6} rows={3} />
      ) : error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-8 text-center text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-sm text-gray-500">
          No services available right now. Add services from the Admin Panel to display them here.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, idx) => {
            return (
              <ScrollReveal
                key={svc._id || idx}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={(idx % 3) * 80}
                className="h-full flex"
              >
                <div
                  className="w-full rounded-none border border-gray-200/90 hover:border-emerald-400 bg-white overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-[0_10px_30px_rgba(15,23,42,0.10)] hover:shadow-[0_18px_42px_rgba(5,150,105,0.18)] hover:-translate-y-1"
                >
                  <div>
                    {/* Framed Image Section */}
                    <div className="p-3.5 pb-0">
                      <div className="relative aspect-[16/9] w-full rounded-none overflow-hidden bg-slate-100 border border-gray-200/80 shadow-[0_6px_16px_rgba(15,23,42,0.08)]">
                        {svc.image ? (
                          <SkeletonImage
                            src={resolveAssetUrl(svc.image)}
                            alt={svc.title}
                            containerClassName="absolute inset-0 bg-white"
                            className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-500"
                            fallback={
                              <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-slate-100 flex flex-col items-center justify-center gap-2 text-emerald-700">
                                <Layers className="w-8 h-8" />
                                <span className="text-xs font-mono font-bold uppercase tracking-wider">
                                  {svc.title}
                                </span>
                              </div>
                            }
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-slate-100 flex flex-col items-center justify-center gap-2 text-emerald-700">
                            <Layers className="w-8 h-8" />
                            <span className="text-xs font-mono font-bold uppercase tracking-wider">
                              {svc.title}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-6 pt-5 pb-4">
                      <div className="flex items-center gap-2.5 pb-3 mb-3 border-b border-gray-100">
                        <div className="w-9 h-9 rounded-none bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                          <Layers className="w-4 h-4" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-700 transition-colors leading-snug">
                          {svc.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                        {svc.description}
                      </p>

                      {svc.features?.length > 0 && (
                        <ul className="space-y-2">
                          {svc.features.map((feat, fIdx) => (
                            <li key={fIdx} className="text-xs sm:text-sm text-gray-700 flex items-start gap-2 font-medium">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="p-6 pt-4 border-t border-gray-100 bg-gray-50/40">
                    <button
                      type="button"
                      onClick={() => handleOpenModal(svc.title)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-600 hover:text-white border border-emerald-200 hover:border-emerald-600 shadow-xs hover:shadow-md transition-all cursor-pointer"
                    >
                      <span>Request Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      )}
      </SectionCard>

      {/* Service Request Modal */}
      {selectedService &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/65 backdrop-blur-sm p-4"
            onClick={handleCloseModal}
          >
            <div
              className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-xl border border-gray-200 shadow-2xl animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-emerald-50/70 border-b border-emerald-100 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                  Request Service / Book Demo
                </span>
                <h3 className="text-lg font-bold text-gray-900 leading-snug">
                  {selectedService}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close modal"
                className="w-8 h-8 rounded-md bg-white border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Your Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-gray-700 uppercase mb-1.5">
                  Message
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Describe your project or service requirement..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 focus:border-emerald-600 focus:outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? 'Sending...' : 'Send Request'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>,
          document.body
        )}
    </>
  );
};

export default ServicesSection;
