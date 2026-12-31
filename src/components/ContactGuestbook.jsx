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

export function ContactGuestbook({ copy, lang = 'en', playClick }) {
  // Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [sending, setSending] = useState(false);
  const [contactStatus, setContactStatus] = useState(null);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    // Basic bot honeypot check
    if (honeypot.trim()) return;

    const cleanName = contactName.trim();
    const cleanEmail = contactEmail.trim();
    const cleanMsg = contactMsg.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    if (!cleanName || !emailOk || !cleanMsg) {
      setContactStatus({ type: 'err', text: copy.contact.validationError });
      playClick('click');
      return;
    }

    setSending(true);
    setContactStatus(null);
    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SITE_CONFIG.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            message: cleanMsg,
            _replyto: cleanEmail,
            _subject: `New Portfolio Message from ${cleanName}`,
            _template: 'table',
          }),
        }
      );

      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === 'true');
      const msgText = String(data.message || '');

      if (ok) {
        setContactStatus({ type: 'ok', text: copy.contact.sentSuccess });
        setContactName('');
        setContactEmail('');
        setContactMsg('');
        playClick('success');
      } else if (/activat/i.test(msgText)) {
        setContactStatus({
          type: 'ok',
          text: `Activation link sent to ${SITE_CONFIG.email} — please check inbox/spam and click Activate once to receive all messages.`,
        });
        playClick('success');
      } else {
        setContactStatus({
          type: 'err',
          text: `Could not send right now. Please email ${SITE_CONFIG.email} directly.`,
        });
        playClick('click');
      }
    } catch {
      setContactStatus({
        type: 'err',
        text: `Network error — please try again or email ${SITE_CONFIG.email} directly.`,
      });
      playClick('click');
    } finally {
      setSending(false);
    }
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
              {/* Hidden honeypot input to block simple spam bots */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
              />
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

              <button type="submit" className="btn-primary btn-full" disabled={sending}>
                <Send size={15} />
                <span>{sending ? 'Sending...' : copy.contact.sendBtn}</span>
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
