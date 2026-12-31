import React, { useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  MessageSquare,
  Send,
  User,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { BrandSocialIcon } from './BrandIcons';

export function ContactGuestbook({ copy, playClick }) {
  // Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactStatus, setContactStatus] = useState(null);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim());
    if (!contactName.trim() || !emailOk || !contactMsg.trim()) {
      setContactStatus({ type: 'err', text: copy.contact.validationError });
      playClick('click');
      return;
    }
    setContactStatus({ type: 'ok', text: copy.contact.sentSuccess });
    setContactName('');
    setContactEmail('');
    setContactMsg('');
    playClick('success');
  };

  const socialOrder = ['instagram', 'tiktok', 'github'];
  const orderedSocials = socialOrder
    .map((id) => SITE_CONFIG.socials.find((s) => s.id === id))
    .filter(Boolean);

  return (
    <section id="Contact" className="contact-section reveal-section">
      <div className="container">
        <h2 className="section-display-title">{copy.contact.heading}</h2>

        <div className="contact-grid">
          {/* Left: Contact form */}
          <div className="panel-card">
            <h3 className="contact-title">{copy.contact.cardTitle}</h3>
            <p className="contact-subtitle">{copy.contact.cardSubtitle}</p>

            <form onSubmit={handleContactSubmit} noValidate>
              <div className="field-group">
                <label className="field-label" htmlFor="contact-name">
                  {copy.contact.nameLabel}
                </label>
                <div className="input-wrap">
                  <User size={16} className="input-icon" />
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    className="form-input has-icon"
                    placeholder={copy.contact.namePlaceholder}
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="contact-email">
                  {copy.contact.emailLabel}
                </label>
                <div className="input-wrap">
                  <Mail size={16} className="input-icon" />
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    className="form-input has-icon"
                    placeholder={copy.contact.emailPlaceholder}
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="contact-message">
                  {copy.contact.messageLabel}
                </label>
                <div className="input-wrap">
                  <MessageSquare size={16} className="input-icon textarea-icon" />
                  <textarea
                    id="contact-message"
                    className="form-textarea has-icon"
                    placeholder={copy.contact.messagePlaceholder}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary btn-full">
                <Send size={15} />
                <span>{copy.contact.sendBtn}</span>
              </button>

              {contactStatus && (
                <div className={`form-feedback ${contactStatus.type}`}>
                  {contactStatus.text}
                </div>
              )}
            </form>
          </div>

          {/* Right: Social link cards */}
          <div className="panel-card contact-social-panel">
            <span className="find-me-label">{copy.contact.findMe}</span>
            <div className="social-card-list">
              {orderedSocials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link-card"
                  onClick={() => playClick('click')}
                >
                  <div className="social-link-left">
                    <BrandSocialIcon id={soc.id} size={26} colorMode="brand" />
                    <div>
                      <div className="social-link-name">{soc.name}</div>
                      <div className="social-link-handle">{soc.handle}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="#64748b" />
                </a>
              ))}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="social-link-card"
                onClick={() => playClick('click')}
              >
                <div className="social-link-left">
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 8,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(44, 103, 237, 0.2)',
                      color: '#60a5fa',
                    }}
                  >
                    <Mail size={15} />
                  </span>
                  <div>
                    <div className="social-link-name">Email</div>
                    <div className="social-link-handle">{SITE_CONFIG.email}</div>
                  </div>
                </div>
                <ArrowUpRight size={16} color="#64748b" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
