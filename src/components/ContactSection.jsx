'use client';
import React, { useState } from 'react';
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaCopy,
  FaCheck,
  FaUser,
  FaBriefcase,
  FaPaperPlane,
  FaRegCommentDots,
  FaClock,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6';
import { toast } from 'react-toastify';
import ScrollReveal from './common/ScrollReveal';
import { portfolioApi } from '../lib/api';

const quickTopics = [
  'Full Stack Web App',
  'Flutter Mobile App',
  'Full-Time Role',
  'Freelance / API Work',
];

const ContactSection = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const emailAddress = "vivekchaurasiya.dev@gmail.com";
  const phoneNumber = "+91 7068767516";
  const whatsappUrl = "https://wa.me/917068767516";
  const linkedinUrl = "https://www.linkedin.com/in/vivek-chaurasiya-84919029b";
  const instagramUrl =
    "https://www.instagram.com/vivek_chaurasiya2332?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==";
  const githubUrl = "https://github.com/vivek-chaurasiya01";
  const googleMapsLink =
    "https://www.google.com/maps/search/?api=1&query=Ram+Ram+Bank+Chauraha,Lucknow,Uttar+Pradesh,India";
  const googleMapsEmbedUrl =
    "https://maps.google.com/maps?q=Ram+Ram+Bank+Chauraha,+Lucknow,+Uttar+Pradesh,+India&t=&z=15&ie=UTF8&iwloc=B&output=embed";

  const handleCopy = (type) => {
    if (type === 'email') {
      navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      navigator.clipboard.writeText(phoneNumber);
      setCopiedPhone(true);
      toast.success("Phone number copied to clipboard!");
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in Name, Email, and Message.");
      return;
    }
    setSubmitting(true);
    try {
      await portfolioApi.submitContact({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });
      toast.success(`Thank you ${formData.name}! Your message has been sent successfully.`);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      toast.error(err.message || "Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 lg:py-20 border-t border-gray-100"
    >
      {/* Section Header */}
      <ScrollReveal direction="left">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <span className="inline-block text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            Contact Me
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-gray-900 tracking-tight leading-tight mb-3">
            Get in <span className="text-emerald-600">Touch</span>
          </h2>
          <p className="text-gray-600 text-base sm:text-[18px] font-normal">
            Available for full-time software engineering roles, freelance projects, and technical consulting.
          </p>
        </div>
      </ScrollReveal>

      {/* Single Unified Main Contact Card with Shadow */}
      <ScrollReveal direction="right" delay={60}>
        <div className="w-full rounded-2xl bg-white border border-gray-200/90 shadow-[0_14px_40px_rgba(15,23,42,0.09)] hover:border-emerald-300 hover:shadow-[0_18px_48px_rgba(4,15,26,0.14)] overflow-hidden transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Left Side Inside Main Card: Contact Info, Google Map & Socials */}
            <div className="lg:col-span-5 bg-slate-50/80 border-b lg:border-b-0 lg:border-r border-gray-200/80 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                {/* Availability Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                  </span>
                  <span>Available for Work &amp; Projects</span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mb-1.5">
                    Contact <span className="text-emerald-600">Information</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Connect directly via email, phone, or WhatsApp. Average response time is under 24 hours.
                  </p>
                </div>

                {/* Direct Contact Info Cards with Shadows */}
                <div className="space-y-3">
                  {/* Email Card */}
                  <div className="p-3.5 rounded-xl bg-white border border-gray-200/85 shadow-[0_4px_16px_rgba(15,23,42,0.06)] hover:border-emerald-400 hover:shadow-[0_8px_24px_rgba(4,15,26,0.12)] transition-all flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                        <FaEnvelope className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">
                          Direct Email
                        </div>
                        <a
                          href={`mailto:${emailAddress}`}
                          className="text-sm font-bold text-gray-900 hover:text-emerald-700 truncate block transition-colors"
                        >
                          {emailAddress}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('email')}
                      className="p-2 rounded-lg bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 text-gray-600 hover:text-emerald-700 transition-colors cursor-pointer shrink-0"
                      title="Copy email"
                    >
                      {copiedEmail ? <FaCheck className="w-3.5 h-3.5 text-emerald-600" /> : <FaCopy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Phone & WhatsApp Card */}
                  <div className="p-3.5 rounded-xl bg-white border border-gray-200/85 shadow-[0_4px_16px_rgba(15,23,42,0.06)] hover:border-emerald-400 hover:shadow-[0_8px_24px_rgba(4,15,26,0.12)] transition-all flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                        <FaPhone className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-wider">
                          Phone &amp; WhatsApp
                        </div>
                        <a
                          href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                          className="text-sm font-bold text-gray-900 hover:text-emerald-700 transition-colors"
                        >
                          {phoneNumber}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone')}
                      className="p-2 rounded-lg bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 text-gray-600 hover:text-emerald-700 transition-colors cursor-pointer shrink-0"
                      title="Copy phone number"
                    >
                      {copiedPhone ? <FaCheck className="w-3.5 h-3.5 text-emerald-600" /> : <FaCopy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Google Map Embed Card with Marker & Shadow */}
                <div className="rounded-xl overflow-hidden bg-white border border-gray-200/90 shadow-[0_6px_22px_rgba(15,23,42,0.08)]">
                  <div className="relative w-full h-44 bg-gray-100">
                    <iframe
                      title="Vivek Chaurasiya Location - Ram Ram Bank Chauraha, Lucknow"
                      src={googleMapsEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="px-3.5 py-2.5 bg-white border-t border-gray-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FaLocationDot className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="text-xs font-semibold text-gray-800 truncate">
                        Ram Ram Bank Chauraha, Lucknow, UP
                      </span>
                    </div>
                    <a
                      href={googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 shrink-0"
                    >
                      <span>Open Map</span>
                      <FaArrowUpRightFromSquare className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom Actions: WhatsApp + Social Icons */}
              <div className="pt-4 border-t border-gray-200/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(37,211,102,0.28)] transition-all"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                    <FaArrowUpRightFromSquare className="w-3 h-3" />
                  </a>

                  <div className="flex items-center gap-2">
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                      className="w-9 h-9 rounded-lg bg-white hover:bg-[#0a66c2] border border-gray-200 text-[#0a66c2] hover:text-white flex items-center justify-center shadow-xs transition-all"
                    >
                      <FaLinkedinIn className="w-4 h-4" />
                    </a>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      title="Instagram"
                      className="w-9 h-9 rounded-lg bg-white hover:bg-[#E1306C] border border-gray-200 text-[#E1306C] hover:text-white flex items-center justify-center shadow-xs transition-all"
                    >
                      <FaInstagram className="w-4 h-4" />
                    </a>
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      title="GitHub"
                      className="w-9 h-9 rounded-lg bg-white hover:bg-gray-900 border border-gray-200 text-gray-800 hover:text-white flex items-center justify-center shadow-xs transition-all"
                    >
                      <FaGithub className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-500">
                  <FaClock className="w-3 h-3 text-emerald-600" />
                  <span>Open to Remote / Hybrid &amp; Freelance Opportunities</span>
                </div>
              </div>
            </div>

            {/* Right Side Inside Main Card: Direct Message Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 p-6 sm:p-8 lg:p-10 bg-white flex flex-col justify-between gap-6"
            >
              <div className="space-y-6">
                {/* Form Header */}
                <div className="flex items-center gap-3.5 pb-4 border-b border-gray-100">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-xs shrink-0">
                    <FaRegCommentDots className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                      Send a Direct Message
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      Have a project idea or job opportunity? Fill out the form below.
                    </p>
                  </div>
                </div>

                {/* Quick Topic Chips */}
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase text-gray-500 mb-2">
                    Select Inquiry Topic (Optional)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickTopics.map((topic) => {
                      const selected = formData.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              subject: selected ? '' : topic,
                            }))
                          }
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer shadow-xs ${
                            selected
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-[0_4px_12px_rgba(4,15,26,0.22)]'
                              : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-400 hover:text-emerald-700 hover:bg-white'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Form Inputs */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-gray-700 mb-1.5">
                        Your Name *
                      </label>
                      <div className="relative">
                        <FaUser className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50/70 border border-gray-200 shadow-2xs focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 text-gray-900 outline-none text-sm transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-gray-700 mb-1.5">
                        Email Address *
                      </label>
                      <div className="relative">
                        <FaEnvelope className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          required
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50/70 border border-gray-200 shadow-2xs focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 text-gray-900 outline-none text-sm transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-gray-700 mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <div className="relative">
                        <FaPhone className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50/70 border border-gray-200 shadow-2xs focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 text-gray-900 outline-none text-sm transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-gray-700 mb-1.5">
                        Subject
                      </label>
                      <div className="relative">
                        <FaBriefcase className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Project Inquiry / Job Role"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50/70 border border-gray-200 shadow-2xs focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 text-gray-900 outline-none text-sm transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-gray-700 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your project requirements, timeline, or role details..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50/70 border border-gray-200 shadow-2xs focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 text-gray-900 outline-none text-sm resize-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-[0_8px_22px_rgba(4,15,26,0.28)] hover:shadow-[0_12px_28px_rgba(4,15,26,0.36)] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
                >
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                  <FaPaperPlane className="w-3.5 h-3.5" />
                </button>

                <span className="text-xs text-gray-500 font-mono hidden sm:inline">
                  Direct reply within 24 hours
                </span>
              </div>
            </form>

          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default ContactSection;
