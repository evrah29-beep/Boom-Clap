import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Sizing & Styling Advice');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please share your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#FDFBFA] min-h-screen py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A85D66] mb-1.5">
            GET IN TOUCH
          </p>
          <h1 className="font-serif-display text-4xl font-medium text-[#2B2326]">
            We&apos;d Love To Hear From You
          </h1>
          <p className="text-sm text-[#6E5F63] mt-2">
            Questions about sizing, fabrics, or an order? Our styling concierge responds within 24
            hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Boutique Details */}
          <div className="lg:col-span-5 bg-[#F8F1EE] rounded-2xl border border-[#EDE0DC] p-7 space-y-6">
            <div>
              <h2 className="font-serif-display text-2xl text-[#2B2326]">
                {STORE_CONFIG.brandName} Atelier
              </h2>
              <p className="text-xs text-[#7A6B6F] mt-1">{STORE_CONFIG.tagline}</p>
            </div>

            <div className="space-y-4 text-sm text-[#4A3D40]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#A85D66] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#2B2326]">Flagship Studio</p>
                  <p className="text-[#6E5F63]">{STORE_CONFIG.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#A85D66] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#2B2326]">Concierge Email</p>
                  <p className="text-[#6E5F63]">{STORE_CONFIG.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#A85D66] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#2B2326]">Phone</p>
                  <p className="text-[#6E5F63]">{STORE_CONFIG.phone}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6D7D3] text-xs text-[#6E5F63]">
              <p className="font-medium text-[#2B2326] mb-1">Studio Hours</p>
              <p>Monday – Saturday: 10:00 AM – 7:00 PM</p>
              <p>Sunday: 11:00 AM – 5:00 PM</p>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#EFE7E3] p-7 sm:p-8">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full bg-[#F7E9E6] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 text-[#A85D66]" />
                </div>
                <h2 className="font-serif-display text-2xl text-[#2B2326]">Message Received ♡</h2>
                <p className="text-sm text-[#6E5F63] max-w-sm mx-auto">
                  Thank you for reaching out to {STORE_CONFIG.brandName}. Our team will reply
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-[#A85D66] text-white text-xs font-medium hover:bg-[#924D56] cursor-pointer"
                >
                  Send Another Note
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Camille Moreau"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                    />
                    {errors.name && <p className="text-xs text-[#A85D66] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="camille@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                    />
                    {errors.email && <p className="text-xs text-[#A85D66] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">Topic</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] bg-white text-sm focus:outline-none focus:border-[#A85D66]"
                  >
                    <option>Sizing &amp; Styling Advice</option>
                    <option>Order &amp; Shipping Inquiry</option>
                    <option>Returns &amp; Exchanges</option>
                    <option>Press &amp; Collaborations</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A3D40] mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5D7D3] text-sm focus:outline-none focus:border-[#A85D66]"
                  />
                  {errors.message && (
                    <p className="text-xs text-[#A85D66] mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-[#A85D66] hover:bg-[#924D56] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
