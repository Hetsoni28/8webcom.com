'use client';

import React, { useState, useRef, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heading } from '@/components/atoms/Heading';
import { Button } from '@/components/atoms/Button';
import { useSiteSettings } from '@/components/providers/SiteSettingsProvider';
import { trackPointer } from '@/lib/utils';
import { Recaptcha, RECAPTCHA_SITE_KEY, type RecaptchaHandle } from '@/components/molecules/Recaptcha';
import { trackEvent } from '@/components/atoms/Analytics';
import { CheckCircle2, ChevronDown, AlertCircle } from 'lucide-react';

export interface EnquiryFormProps {
  /** Dropdown options (Sanity → Contact Page). Not used when `service` is given. */
  services?: string[];
  /** Fixes the service (service pages): no dropdown, the enquiry is for this service. */
  service?: string;
  /** Analytics form name. */
  formName?: string;
  /** Page the enquiry was sent from, shown in the email. */
  pagePath?: string;
}

// Enquiry form → POST /api/contact → info@8webcom.com. Used on the Contact page
// (service dropdown) and on each service page (service fixed).
const noSubscribe = () => () => {};
const readServiceParam = () => new URLSearchParams(window.location.search).get('service')?.trim() ?? '';

export function EnquiryForm({ services = [], service, formName = 'contact', pagePath }: EnquiryFormProps) {
  const { contact, labels } = useSiteSettings();
  const t = labels.form;
  const SUBMIT_FALLBACK = `Sorry, something went wrong. Please call us on ${contact.phone} or email ${contact.email}.`;
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    service: service ?? '',
    message: '',
  });

  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const recaptchaRef = useRef<RecaptchaHandle>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Contact page opened from a service page's "Enquire Now" (?service=Web Development):
  // that service is chosen until the visitor picks another, and added to the list
  // if Sanity's list doesn't have it. Empty while server-rendering.
  const preset = useSyncExternalStore(noSubscribe, readServiceParam, () => '');
  const chosenService = service ?? (formData.service || preset);
  const options = preset && !services.includes(preset) ? [...services, preset] : services;


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'mobile') {
      const numeric = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({ ...prev, mobile: numeric }));
      if (errors.mobile) setErrors(prev => ({ ...prev, mobile: '' }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Please enter your mobile number.";
    } else if (formData.mobile.length !== 10) {
      newErrors.mobile = "Mobile number must be exactly 10 digits.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!chosenService) {
      newErrors.service = "Please select a service you need.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please write a brief description of your project.";
    }

    if (RECAPTCHA_SITE_KEY && !recaptchaToken) {
      newErrors.captcha = 'Please tick “I’m not a robot” before sending.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Read the honeypot before any await (currentTarget is cleared afterwards)
    const honeypot = String(new FormData(e.currentTarget).get('website') ?? '');

    setIsSubmitting(true);
    try {
      const request: RequestInit = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, service: chosenService, page: pagePath, website: honeypot, recaptchaToken }),
      };
      const res = await fetch('/api/contact/', request);
      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.ok) {
        const fieldErrors: Record<string, string> = result.errors ?? {};
        setErrors({
          ...fieldErrors,
          submit: result.error ?? (Object.keys(fieldErrors).length ? 'Please correct the highlighted fields.' : SUBMIT_FALLBACK),
        });
        recaptchaRef.current?.reset(); // the token was used up by this attempt
        return;
      }

      setIsSubmitted(true);
      trackEvent('generate_lead', { form_name: formName, service: chosenService });
    } catch {
      setErrors({ submit: SUBMIT_FALLBACK });
      recaptchaRef.current?.reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="enquiry-form"
      onMouseMove={trackPointer}
      className="scroll-mt-32 group/spot relative bg-[#f0f7f9] p-6 sm:p-8 lg:p-10 rounded-3xl border border-[#e2eef2] shadow-sm overflow-hidden"
    >
      {/* Mouse spotlight: CSS variables only, so typing never re-renders on mouse move */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: 'radial-gradient(400px circle at var(--mx) var(--my), color-mix(in srgb, var(--brand-primary) 8%, transparent), transparent 80%)',
        }}
      />
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-12 space-y-4"
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <Heading as="h3" size="md">{t.successTitle}</Heading>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm mx-auto">
              {t.successText}
            </p>
            <Button
              variant="outlined"
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ name: '', mobile: '', email: '', service: service ?? '', message: '' });
                setRecaptchaToken(null);
              }}
            >
              {t.again}
            </Button>
          </motion.div>
        ) : (
          <form key="form" onSubmit={handleSubmit} className="space-y-4 relative z-10" noValidate>
            {/* Live Region for Screen Reader Announcements */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {isSubmitting && "Submitting your message, please wait..."}
              {Object.keys(errors).length > 0 && `The form has ${Object.keys(errors).length} error${Object.keys(errors).length > 1 ? 's' : ''}. Please correct them before submitting.`}
            </div>

            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Your Full Name (required)
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t.namePlaceholder}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "error-contact-name" : undefined}
                className={`w-full px-5 py-3.5 rounded-xl border bg-white text-base sm:text-sm text-neutral placeholder:text-gray-400 focus:outline-none transition-all ${
                  errors.name
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                    : 'border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20'
                }`}
              />
              {errors.name && (
                <p id="error-contact-name" role="alert" className="text-xs text-red-500 font-medium mt-1 pl-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Mobile */}
              <div>
                <label htmlFor="contact-mobile" className="sr-only">
                  Mobile Number 10 digits (required)
                </label>
                <input
                  id="contact-mobile"
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  maxLength={10}
                  placeholder={t.mobilePlaceholder}
                  aria-required="true"
                  aria-invalid={Boolean(errors.mobile)}
                  aria-describedby={errors.mobile ? "error-contact-mobile" : undefined}
                  className={`w-full px-5 py-3.5 rounded-xl border bg-white text-base sm:text-sm text-neutral placeholder:text-gray-400 focus:outline-none transition-all ${
                    errors.mobile
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                      : 'border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20'
                  }`}
                />
                {errors.mobile && (
                  <p id="error-contact-mobile" role="alert" className="text-xs text-red-500 font-medium mt-1 pl-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.mobile}</span>
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email Address (required)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={t.emailPlaceholder}
                  aria-required="true"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "error-contact-email" : undefined}
                  className={`w-full px-5 py-3.5 rounded-xl border bg-white text-base sm:text-sm text-neutral placeholder:text-gray-400 focus:outline-none transition-all ${
                    errors.email
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                      : 'border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20'
                  }`}
                />
                {errors.email && (
                  <p id="error-contact-email" role="alert" className="text-xs text-red-500 font-medium mt-1 pl-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Service: fixed on a service page, a dropdown on the Contact page */}
            {service ? (
              <p className="w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white/70 text-base sm:text-sm text-neutral">
                <span className="text-gray-500">Service: </span>
                <span className="font-semibold">{service}</span>
              </p>
            ) : (
              <div className="relative">
                <label htmlFor="contact-service" className="sr-only">
                  Select Service (required)
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={chosenService}
                  onChange={handleInputChange}
                  aria-required="true"
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "error-contact-service" : undefined}
                  className={`w-full px-5 py-3.5 rounded-xl border bg-white text-base sm:text-sm text-neutral focus:outline-none appearance-none transition-all cursor-pointer ${
                    errors.service
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                      : 'border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20'
                  }`}
                >
                  <option value="" disabled>{t.servicePlaceholder}</option>
                  {options.map((srv) => (
                    <option key={srv} value={srv}>{srv}</option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                {errors.service && (
                  <p id="error-contact-service" role="alert" className="text-xs text-red-500 font-medium mt-1 pl-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>
            )}

            {/* Message Textarea */}
            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your Message or Project Inquiry (required)
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                placeholder={service ? `Tell us about your ${service} project... *` : t.messagePlaceholder}
                aria-required="true"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "error-contact-message" : undefined}
                className={`w-full px-5 py-3.5 rounded-xl border bg-white text-base sm:text-sm text-neutral placeholder:text-gray-400 focus:outline-none transition-all resize-y ${
                  errors.message
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                    : 'border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20'
                }`}
              />
              {errors.message && (
                <p id="error-contact-message" role="alert" className="text-xs text-red-500 font-medium mt-1 pl-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* Google reCAPTCHA v2 — verified again on the server */}
            <div className="pt-2">
              <Recaptcha
                ref={recaptchaRef}
                onChange={(token) => {
                  setRecaptchaToken(token);
                  if (token) setErrors((prev) => ({ ...prev, captcha: '' }));
                }}
              />
              {errors.captcha && (
                <motion.div
                  id="error-contact-captcha"
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-1.5 text-xs text-red-500 font-medium mt-2 pl-1"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.captcha}</span>
                </motion.div>
              )}
            </div>

            {/* Honeypot: hidden from people, filled in by spam bots */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px opacity-0"
            />

            {errors.submit && (
              <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errors.submit}</span>
              </div>
            )}

            {/* Submit Button with Spring Hover & Tap Physics */}
            <motion.div 
              whileHover={{ scale: 1.012 }}
              whileTap={{ scale: 0.988 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="pt-2"
            >
              <Button
                type="submit"
                variant="primary"
                loading={isSubmitting}
                className="w-full rounded-btn-wide! py-4 text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                icon={
                  <svg
                    className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                }
              >
                {t.submit}
              </Button>
            </motion.div>

          </form>
        )}
      </AnimatePresence>
    </div>
  );
}
