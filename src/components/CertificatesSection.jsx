import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Download, Eye, FileBadge2, X } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

export default function CertificatesSection({ onPlaceholderAction }) {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certificates" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Learning</span>
          <h2 className="section-title">CERTIFICATIONS &amp; WORKSHOPS</h2>
          <p className="section-subtitle">
            Workshops attended and verified learning milestones.
          </p>
        </motion.div>

        <div className="certificates-grid">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              className="glass-card"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="cert-preview">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 10 }}
                  />
                ) : (
                  <>
                    <div
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 14,
                        background: 'var(--accent-dim)',
                        border: '1px solid var(--border-color)',
                        display: 'grid',
                        placeItems: 'center',
                        color: 'var(--accent)'
                      }}
                    >
                      <FileBadge2 size={26} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {cert.imagePlaceholder}
                    </span>
                  </>
                )}
              </div>

              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    marginBottom: 10
                  }}
                >
                  <span className="stage-badge">{cert.issuer}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    {cert.date}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    marginBottom: 10
                  }}
                >
                  {cert.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 20, flex: 1 }}>
                  {cert.description}
                </p>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ flex: 1, padding: '10px 14px', fontSize: '0.86rem' }}
                    onClick={() => setSelectedCert(cert)}
                  >
                    <Eye size={16} />
                    <span>View Certificate</span>
                  </button>

                  {cert.downloadUrl ? (
                    <a
                      href={cert.downloadUrl}
                      download
                      className="btn btn-outline"
                      style={{ flex: 1, padding: '10px 14px', fontSize: '0.86rem' }}
                    >
                      <Download size={16} />
                      <span>Download</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ flex: 1, padding: '10px 14px', fontSize: '0.86rem', opacity: 0.75 }}
                      onClick={() => {
                        if (onPlaceholderAction) {
                          onPlaceholderAction(
                            `No downloadable file attached for "${cert.title}" yet. Add downloadUrl in src/data/portfolioData.js.`
                          );
                        }
                      }}
                    >
                      <Download size={16} />
                      <span>File Pending</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className="glass-card modal-card"
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.title}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 18
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Award size={20} style={{ color: 'var(--accent)' }} />
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700 }}>
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>

              <div
                style={{
                  minHeight: 280,
                  borderRadius: 14,
                  border: '1px dashed var(--border-color)',
                  background: 'var(--bg-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  padding: 24,
                  marginBottom: 18,
                  textAlign: 'center'
                }}
              >
                {selectedCert.image ? (
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    style={{ maxWidth: '100%', maxHeight: 420, borderRadius: 10 }}
                  />
                ) : (
                  <>
                    <FileBadge2 size={44} style={{ color: 'var(--accent)' }} />
                    <div style={{ fontWeight: 600 }}>{selectedCert.imagePlaceholder}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', maxWidth: 380 }}>
                      Upload your certificate image to <code style={{ color: 'var(--accent)' }}>public/certificates/</code> and
                      link it in <code style={{ color: 'var(--accent)' }}>src/data/portfolioData.js</code>.
                    </div>
                  </>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Issuer: <strong style={{ color: 'var(--text-main)' }}>{selectedCert.issuer}</strong>
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: 'var(--accent)' }}>
                  {selectedCert.date}
                </span>
              </div>
              <p style={{ marginTop: 10, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                {selectedCert.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
