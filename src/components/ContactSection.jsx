import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import './ContactSection.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: 'Table Reservation',
  message: '',
};

export default function ContactSection({ hideHeader = false }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,18}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters in your message.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby={hideHeader ? undefined : 'contact-heading'}>
      <div className="container">
        {!hideHeader && (
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <span className="eyebrow">Visit &amp; Connect</span>
            <h2 id="contact-heading" className="section-title">
              Find Your Table at Brew &amp; Bite
            </h2>
            <p className="section-subtitle">
              Drop by for a quiet morning espresso, book a corner table for your group, or send
              us a note for café events and takeaway platters.
            </p>
          </motion.div>
        )}

        <div className={`contact__grid ${hideHeader ? 'contact__grid--flush' : ''}`}>
          {/* Left: Info + Map Placeholder Card */}
          <motion.div
            className="contact__details"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="contact__info-cards">
              <div className="contact__info-row">
                <span className="contact__icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <h3>Café Address</h3>
                  <p>
                    {BRAND.address.line1}
                    <br />
                    {BRAND.address.line2}
                  </p>
                </div>
              </div>

              <div className="contact__info-row">
                <span className="contact__icon" aria-hidden="true">
                  <Clock size={19} />
                </span>
                <div>
                  <h3>Opening Hours</h3>
                  {BRAND.hours.map((h) => (
                    <p key={h.days}>
                      <strong>{h.days}:</strong> {h.time}
                    </p>
                  ))}
                </div>
              </div>

              <div className="contact__info-row">
                <span className="contact__icon" aria-hidden="true">
                  <Phone size={19} />
                </span>
                <div>
                  <h3>Phone &amp; Email</h3>
                  <p>
                    <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
                  </p>
                  <p>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Architectural Map Placeholder */}
            <div className="contact__map-card" aria-label="Google Maps location preview">
              <div className="contact__map-grid" aria-hidden="true">
                <span className="contact__map-road contact__map-road--h1" />
                <span className="contact__map-road contact__map-road--h2" />
                <span className="contact__map-road contact__map-road--v1" />
                <span className="contact__map-road contact__map-road--v2" />
                <span className="contact__map-pin">
                  <MapPin size={22} />
                </span>
              </div>

              <div className="contact__map-bar">
                <div>
                  <strong>{BRAND.name} Lounge</strong>
                  <span>Indiranagar 100 Ft Rd · Map Placeholder</span>
                </div>
                <a
                  href={BRAND.address.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__map-link"
                >
                  <span>Directions</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="contact__socials">
              <span>Follow us:</span>
              <div className="contact__social-list">
                {BRAND.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="contact__social-pill"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            className="contact__form-card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            {submitted ? (
              <div className="contact__success">
                <CheckCircle2 size={42} className="contact__success-icon" />
                <h3>Message Received!</h3>
                <p>
                  Thanks for reaching out to {BRAND.name}. Our café host team will reply to
                  your note within a few hours.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-head">
                  <Mail size={18} className="contact__form-icon" />
                  <h3>Send Us a Message</h3>
                </div>

                <div className="contact__field-row">
                  <div className="contact__field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Aarav Sharma"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="contact__error">{errors.name}</span>}
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="contact__error">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact__field-row">
                  <div className="contact__field">
                    <label htmlFor="contact-phone">Phone (Optional)</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <span className="contact__error">{errors.phone}</span>}
                  </div>

                  <div className="contact__field">
                    <label htmlFor="contact-subject">Inquiry Type</label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                    >
                      <option value="Table Reservation">Table Reservation</option>
                      <option value="Group / Event Catering">Group / Event Catering</option>
                      <option value="Menu Question">Menu Question</option>
                      <option value="Feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-message">Your Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    placeholder="Tell us your preferred date, seating request, or question..."
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="contact__error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary contact__submit">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
