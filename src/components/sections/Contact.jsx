import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Copy,
  Check,
  CheckCircle,
  Loader2,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../ui/BrandIcons';
import { SOCIAL_LINKS, PERSONAL } from '../../utils/constants';
import { fadeInUp, slideInLeft, slideInRight, staggerContainer, viewportConfig } from '../../animations/variants';

/**
 * Contact — Two-column layout with info/social links and contact form.
 */
export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const socials = [
    { icon: GithubIcon, href: SOCIAL_LINKS.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
    { icon: TwitterIcon, href: SOCIAL_LINKS.twitter, label: 'Twitter' },
    { icon: Mail, href: SOCIAL_LINKS.email, label: 'Email' },
  ];

  /* Copy email to clipboard */
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Fallback — do nothing */
    }
  };

  /* Handle form input changes */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  /* Validate form */
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Invalid email address';
    if (!formData.subject) newErrors.subject = 'Please select a subject';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  /* Handle form submission (simulated) */
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    /* Simulate API call */
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 4000);
    }, 2000);
  };

  const inputClasses =
    'w-full bg-white/5 border rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition-all outline-none';

  const mv = (variants) => (prefersReducedMotion ? {} : { variants });

  return (
    <section id="contact" aria-label="Get In Touch" className="section-padding relative">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.08) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="container-custom relative">
        {/* Section title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold gradient-text text-center mb-16"
          {...mv(fadeInUp)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          Get In Touch
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* LEFT — Info */}
          <motion.div
            className="space-y-8"
            {...mv(slideInLeft)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Let&apos;s Build Something Together
              </h3>
              <p className="text-white/60 mt-4 leading-relaxed">
                Have a project in mind or want to collaborate? I&apos;d love to hear from you.
                Let&apos;s create something amazing together.
              </p>
            </div>

            {/* Email with copy button */}
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-violet-400" />
              <span className="text-white/80">{PERSONAL.email}</span>
              <button
                onClick={copyEmail}
                className="p-2 rounded-lg bg-white/5 text-white/50 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
              {copied && (
                <span className="text-green-400 text-sm animate-pulse">Copied!</span>
              )}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-violet-400 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/10 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 text-white/50">
              <MapPin className="w-5 h-5 text-violet-400" />
              <span>{PERSONAL.location}</span>
            </div>
          </motion.div>

          {/* RIGHT — Contact form */}
          <motion.div
            className="glass-card rounded-2xl p-6 md:p-8"
            {...mv(slideInRight)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {success ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-400 mb-4" />
                <h4 className="text-xl font-bold text-white">Message Sent!</h4>
                <p className="text-white/60 mt-2">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm text-white/60 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`${inputClasses} ${errors.name ? 'border-red-500/50' : 'border-white/10'}`}
                    placeholder="John Doe"
                    aria-required="true"
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-red-400 text-xs mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm text-white/60 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`${inputClasses} ${errors.email ? 'border-red-500/50' : 'border-white/10'}`}
                    placeholder="john@example.com"
                    aria-required="true"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-red-400 text-xs mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="contact-subject" className="block text-sm text-white/60 mb-2">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`${inputClasses} ${errors.subject ? 'border-red-500/50' : 'border-white/10'} ${
                      !formData.subject ? 'text-white/30' : ''
                    }`}
                    aria-required="true"
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>
                    <option value="job">Job Opportunity</option>
                    <option value="freelance">Freelance</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && (
                    <p id="subject-error" className="text-red-400 text-xs mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm text-white/60 mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`${inputClasses} min-h-[120px] resize-y ${
                      errors.message ? 'border-red-500/50' : 'border-white/10'
                    }`}
                    placeholder="Tell me about your project..."
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="text-red-400 text-xs mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-shimmer rounded-xl py-4 text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
