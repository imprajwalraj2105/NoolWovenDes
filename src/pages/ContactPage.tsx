import React, { useState } from 'react';
import { Mail, Phone, MapPin, Video, Clock, MessageSquare, Send, CheckCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [formType, setFormType] = useState<'inquiry' | 'concierge'>('concierge');
  const [submitted, setSubmitted] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: 'Bridal Trousseau',
    preferredDate: '',
    preferredTime: '11:00 AM - 12:00 PM',
    message: '',
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does the Virtual Saree Concierge Video Call work?',
      a: 'During your 30-minute private video session, our senior textile curator presents handpicked sarees under calibrated natural daylight, draped in real-time, showing pleat memory, border drape, and zari luster up-close.',
    },
    {
      q: 'Are your sarees certified by the Silk Mark Organisation of India?',
      a: 'Yes, every single pure silk saree at NOOL carries the tamper-evident Silk Mark hologram tag and certified Handloom Mark label with an individual weaver batch registration number.',
    },
    {
      q: 'Can I order a custom unstitched or tailored blouse piece?',
      a: 'All our sarees include a matching 0.8m to 0.9m unstitched blouse fabric. If you select our "Custom Tailored Stitching" service, our master bespoke tailors will craft the blouse to your exact measurements with lining and padding included.',
    },
    {
      q: 'What is your international shipping and delivery timeframe?',
      a: 'We ship insured worldwide via DHL Express. Deliveries across India arrive in 2-4 business days. International orders to the US, UK, Europe, UAE, and Singapore arrive in 4-6 business days.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast({
      title: formType === 'concierge' ? 'Concierge Appointment Requested! 🎥' : 'Message Sent Successfully',
      description: 'Our senior textile curator will connect with you within 24 hours.',
      type: 'success',
    });
  };

  return (
    <div className="min-h-screen bg-nool-cream saree-weave-bg py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
            Bespoke Textile Consultation
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif text-nool-charcoal font-normal">
            Saree Concierge & Studios
          </h1>
          <p className="text-sm text-nool-muted font-light">
            Whether you seek bridal trousseau guidance, private video draping, or general inquiries, our textile curators are here to assist you.
          </p>
        </div>

        {/* 2 Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form & Appointment Booking */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-nool-sand shadow-nool-md space-y-8">
            
            {/* Tabs to toggle between Concierge & General Inquiry */}
            <div className="flex border-b border-nool-sand pb-4 gap-4">
              <button
                onClick={() => {
                  setFormType('concierge');
                  setSubmitted(false);
                }}
                className={`flex items-center gap-2 pb-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all border-b-2 ${
                  formType === 'concierge'
                    ? 'border-nool-burgundy text-nool-burgundy'
                    : 'border-transparent text-nool-muted hover:text-nool-charcoal'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>Book 1-on-1 Video Concierge</span>
              </button>

              <button
                onClick={() => {
                  setFormType('inquiry');
                  setSubmitted(false);
                }}
                className={`flex items-center gap-2 pb-2 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all border-b-2 ${
                  formType === 'inquiry'
                    ? 'border-nool-burgundy text-nool-burgundy'
                    : 'border-transparent text-nool-muted hover:text-nool-charcoal'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>General Message</span>
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-nool-charcoal font-semibold uppercase">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Radhika Sundaram"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-3 bg-nool-cream/40 border border-nool-sand rounded-xl focus:outline-none focus:border-nool-burgundy text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-nool-charcoal font-semibold uppercase">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="radhika@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-3 bg-nool-cream/40 border border-nool-sand rounded-xl focus:outline-none focus:border-nool-burgundy text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-nool-charcoal font-semibold uppercase">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98401 23456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-3 bg-nool-cream/40 border border-nool-sand rounded-xl focus:outline-none focus:border-nool-burgundy text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-nool-charcoal font-semibold uppercase">Purpose / Occasion</label>
                    <select
                      value={formData.occasion}
                      onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                      className="w-full px-3.5 py-3 bg-nool-cream/40 border border-nool-sand rounded-xl focus:outline-none focus:border-nool-burgundy text-xs text-nool-charcoal"
                    >
                      <option>Bridal Trousseau Selection</option>
                      <option>Festive & Wedding Guest Wear</option>
                      <option>Everyday & Cultural Handlooms</option>
                      <option>Corporate & Gifting Inquiries</option>
                    </select>
                  </div>
                </div>

                {formType === 'concierge' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-nool-sand/30 rounded-xl border border-nool-sand">
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">Preferred Date</label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-nool-sand rounded-lg text-xs"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-nool-charcoal font-semibold uppercase">Preferred Time Slot (IST)</label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-nool-sand rounded-lg text-xs"
                      >
                        <option>11:00 AM - 12:00 PM IST</option>
                        <option>02:30 PM - 03:30 PM IST</option>
                        <option>05:00 PM - 06:00 PM IST</option>
                        <option>08:00 PM - 09:00 PM IST (US/EU Friendly)</option>
                      </select>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-nool-charcoal font-semibold uppercase">Special Preferences or Notes</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about specific colors, weaves (e.g. Kanchipuram Korvai, Jamdani), or family traditions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-3 bg-nool-cream/40 border border-nool-sand rounded-xl focus:outline-none focus:border-nool-burgundy text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-nool-burgundy hover:bg-nool-burgundy-dark text-white font-semibold uppercase tracking-wider rounded-xl shadow-nool-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{formType === 'concierge' ? 'Confirm Video Appointment Request' : 'Send Message'}</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl text-nool-charcoal">We Have Received Your Request</h3>
                  <p className="text-xs text-nool-muted max-w-sm mx-auto">
                    A dedicated NOOL textile curator will review your preferences and send a calendar invitation and WhatsApp confirmation shortly.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-nool-burgundy font-semibold hover:underline"
                >
                  Submit another request
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Studios, WhatsApp, and Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct WhatsApp Concierge Card */}
            <div className="p-6 bg-emerald-900 text-white rounded-3xl border border-emerald-700/50 shadow-nool-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-700 rounded-2xl text-white">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium">Direct WhatsApp Concierge</h3>
                  <p className="text-xs text-emerald-200">Instant response from 9:30 AM to 8:30 PM IST</p>
                </div>
              </div>
              <p className="text-xs text-emerald-100 font-light leading-relaxed">
                Connect directly with our master draping advisors for instantaneous high-definition video clips of saree borders, fall drape, and custom color swatches.
              </p>
              <a
                href="https://wa.me/919840123456"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow"
              >
                <span>Chat on WhatsApp (+91 98401 23456)</span>
              </a>
            </div>

            {/* Studio Locations */}
            <div className="p-6 bg-white rounded-3xl border border-nool-sand shadow-nool-sm space-y-6">
              <h3 className="font-serif text-xl font-medium text-nool-charcoal">
                Flagship Heritage Studios
              </h3>

              <div className="space-y-4 text-xs text-nool-charcoal/90">
                <div className="p-3 rounded-xl bg-nool-cream/60 border border-nool-sand space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-nool-burgundy">
                    <MapPin className="w-4 h-4 text-nool-gold" />
                    <span>Chennai Flagship Pavilion</span>
                  </div>
                  <p className="text-nool-muted pl-6">
                    42 Kasturi Rangan Road, Alwarpet, Chennai, Tamil Nadu 600018
                  </p>
                  <p className="text-[11px] text-nool-charcoal pl-6">
                    Hours: Mon - Sat: 10:00 AM - 8:00 PM • Sun: 11:00 AM - 6:00 PM
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-nool-cream/60 border border-nool-sand space-y-1.5">
                  <div className="flex items-center gap-2 font-semibold text-nool-burgundy">
                    <MapPin className="w-4 h-4 text-nool-gold" />
                    <span>Bengaluru Experience Gallery</span>
                  </div>
                  <p className="text-nool-muted pl-6">
                    88 Lavelle Road, Shanthala Nagar, Bengaluru, Karnataka 560001
                  </p>
                  <p className="text-[11px] text-nool-charcoal pl-6">
                    Hours: Tue - Sun: 10:30 AM - 7:30 PM (Closed Mondays)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-3xl mx-auto space-y-6 pt-12">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-nool-gold-dark font-mono font-semibold">
              Curator Answers
            </span>
            <h2 className="text-3xl font-serif text-nool-charcoal">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-nool-sand shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex justify-between items-center font-serif text-base sm:text-lg font-medium text-nool-charcoal hover:bg-nool-sand/20 transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp className="w-4 h-4 text-nool-burgundy" /> : <ChevronDown className="w-4 h-4 text-nool-muted" />}
                </button>
                {openFaq === idx && (
                  <div className="p-5 pt-0 border-t border-nool-sand/40 text-xs text-nool-charcoal/80 font-light leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
