import { useState } from 'react';
import { Button, Container, SectionHeader } from '@/components/ui/index.js';
import '@/styles/work-showcase.css';

/**
 * Home page "Our Work" teaser.
 * A Laptop / Mobile toggle shows a featured project's website inside a device frame.
 * Projects and copy come from homeContent.js (content.work).
 */
export default function WorkShowcase({ content }) {
  const projects = content.projects ?? [];
  const views = content.views ?? [];
  const [view, setView] = useState(views[0]?.id ?? 'laptop');
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState({});

  if (projects.length === 0) return null;

  const project = projects[index];
  const imageKey = `${project.id}-${view}`;
  const src = `${import.meta.env.BASE_URL}images/work/${imageKey}.png`;
  const showFallback = Boolean(broken[imageKey]);

  const go = (step) => {
    setIndex((i) => (i + step + projects.length) % projects.length);
  };

  const screen = showFallback ? (
    <div className="ws-fallback">
      <span>{project.title}</span>
    </div>
  ) : (
    <img
      src={src}
      alt={`${project.title} on ${view === 'mobile' ? 'mobile' : 'laptop'}`}
      loading="lazy"
      onError={() => setBroken((b) => ({ ...b, [imageKey]: true }))}
    />
  );

  return (
    <Container as="section" className="section work" aria-labelledby="work-title">
      <div className="work__visual ws-visual">
        <div className="work__blob" aria-hidden="true" />

        <div className="ws-tabs" role="tablist" aria-label="Device view">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={view === v.id}
              className={`ws-tab ${view === v.id ? 'is-active' : ''}`}
              onClick={() => setView(v.id)}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="ws-device" role="tabpanel">
          {view === 'mobile' ? (
            <div className="ws-phone">
              <div className="ws-phone__screen">{screen}</div>
            </div>
          ) : (
            <div className="ws-laptop">
              <div className="ws-laptop__screen">{screen}</div>
              <div className="ws-laptop__base" aria-hidden="true" />
            </div>
          )}
        </div>

        {projects.length > 1 && (
          <div className="ws-controls">
            <button type="button" className="ws-arrow" aria-label="Previous project" onClick={() => go(-1)}>
              ‹
            </button>
            <div className="ws-dots">
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Show ${p.title}`}
                  aria-current={i === index}
                  className={`ws-dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button type="button" className="ws-arrow" aria-label="Next project" onClick={() => go(1)}>
              ›
            </button>
          </div>
        )}
      </div>

      <div className="work__text">
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="ws-project">
          <p className="ws-project__category">{project.category}</p>
          <p className="ws-project__title">{project.title}</p>
          {project.description && <p className="ws-project__text">{project.description}</p>}
        </div>

        <Button to={content.cta.to} variant="ghost">
          {content.cta.label} →
        </Button>
      </div>
    </Container>
  );
}
