import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { CertificateArtwork } from './CertificateCard';

export function CertificateModal({ item, lang, closeLabel, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title[lang] || item.title.en}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label={closeLabel}
      >
        <X size={20} />
      </button>

      <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
        <CertificateArtwork item={item} lang={lang} />
      </div>
    </div>
  );
}
