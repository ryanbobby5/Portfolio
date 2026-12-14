import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Github, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

function TiltProjectCard({ project, index, onPlaceholderAction }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleLinkClick = (url, type) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (onPlaceholderAction) {
      onPlaceholderAction(
        `${type} link for Project ${project.number} is not added yet. Update src/data/portfolioData.js when ready.`
      );
    }
  };

  return (
    <motion.article
      className="glass-card project-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY
      }}
      whileHover={{ y: -6 }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="project-thumb">
        <span className="project-number">PROJECT {project.number}</span>
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: 'var(--accent-dim)',
                border: '1px solid var(--border-color)',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--accent)'
              }}
            >
              <Code2 size={24} />
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              {project.imagePlaceholder}
            </span>
          </>
        )}
      </div>

      <div className="project-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <h3 className="project-title" style={{ marginBottom: 0 }}>
            {project.title}
          </h3>
          {project.isPlaceholder && <span className="placeholder-pill">Editable</span>}
        </div>

        <p className="project-desc">{project.description}</p>

        <div className="skill-tags">
          {project.techStack.map((tech, i) => (
            <span key={`${project.id}-${i}`} className="skill-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => handleLinkClick(project.githubUrl, 'GitHub')}
          >
            <Github size={15} />
            <span>GitHub</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleLinkClick(project.liveUrl, 'Live Demo')}
          >
            <ExternalLink size={15} />
            <span>Live Demo</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({ onPlaceholderAction }) {
  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Showcase</span>
          <h2 className="section-title">FEATURED PROJECTS</h2>
          <p className="section-subtitle">Some things I&apos;ve built and experimented with.</p>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={idx}
              onPlaceholderAction={onPlaceholderAction}
            />
          ))}
        </div>

        <div style={{ marginTop: 40, display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              if (onPlaceholderAction) {
                onPlaceholderAction(
                  'Projects are managed centrally in src/data/portfolioData.js — add more projects anytime.'
                );
              }
            }}
          >
            <span>View All Projects</span>
            <ArrowRight size={17} className="arrow-icon" />
          </button>
        </div>
      </div>
    </section>
  );
}
