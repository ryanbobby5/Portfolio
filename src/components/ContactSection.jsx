import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: ''
};

export default function ContactSection({ onPlaceholderAction }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please fix the highlighted fields before sending.' });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message:
          'Email delivery is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in a .env file to enable sending.'
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: form.fullName.trim(),
            from_email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim()
          }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send message via EmailJS.');
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Your message has been sent successfully! Thank you for reaching out.'
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to send message right now. Please try again later.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const socialItems = [
    { key: 'github', icon: Github, data: PERSONAL_INFO.socials.github },
    { key: 'linkedin', icon: Linkedin, data: PERSONAL_INFO.socials.linkedin },
    { key: 'instagram', icon: Instagram, data: PERSONAL_INFO.socials.instagram },
    { key: 'email', icon: Mail, data: PERSONAL_INFO.socials.email }
  ];

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">LET&apos;S CONNECT</h2>
          <p className="section-subtitle">
            Have an idea, opportunity, or just want to say hello? Let&apos;s talk.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="glass-card"
            style={{ padding: 28 }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 700, marginBottom: 10 }}>
              Direct Channels
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 22 }}>
              Based in {PERSONAL_INFO.location}. Open to learning collaborations, student projects, and tech conversations.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              <div className="info-card">
                <div className="info-card-icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="info-card-label">Location</div>
                  <div className="info-card-value">{PERSONAL_INFO.location}</div>
                </div>
              </div>

              <div className="info-card">
                <div className="info-card-icon">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="info-card-label">Email</div>
                  <div className="info-card-value">{PERSONAL_INFO.email}</div>
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                marginBottom: 12
              }}
            >
              Social Profiles
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {socialItems.map(({ key, icon: Icon, data }) => (
                <button
                  key={key}
                  type="button"
                  className="social-pill"
                  onClick={() => {
                    if (data.url) {
                      window.open(data.url, '_blank', 'noopener,noreferrer');
                    } else if (onPlaceholderAction) {
                      onPlaceholderAction(`${data.label} placeholder: ${data.placeholder}`);
                    }
                  }}
                >
                  <Icon size={15} style={{ color: 'var(--accent)' }} />
                  <span>{data.url ? data.label : data.placeholder}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.form
            className="glass-card"
            style={{ padding: 28 }}
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className="form-input"
                placeholder="Enter your full name"
                value={form.fullName}
                onChange={handleChange}
                required
              />
              {errors.fullName && <span className="form-error">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">
                Subject *
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                className="form-input"
                placeholder="What is this regarding?"
                value={form.subject}
                onChange={handleChange}
                required
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="form-textarea"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                required
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            {status.type !== 'idle' && (
              <div
                role="alert"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  padding: '12px 14px',
                  borderRadius: 12,
                  marginBottom: 18,
                  fontSize: '0.88rem',
                  background:
                    status.type === 'success' ? 'rgba(57, 255, 20, 0.1)' : 'rgba(255, 95, 86, 0.12)',
                  border:
                    status.type === 'success'
                      ? '1px solid rgba(57, 255, 20, 0.4)'
                      : '1px solid rgba(255, 95, 86, 0.4)',
                  color: status.type === 'success' ? 'var(--accent-secondary)' : '#ff8a84'
                }}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
              style={{ width: '100%', opacity: submitting ? 0.8 : 1 }}
            >
              {submitting ? (
                <>
                  <Loader2 size={17} style={{ animation: 'spinSlow 1s linear infinite' }} />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} className="arrow-icon" />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
