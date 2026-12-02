import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS, type ProjectCase } from '../data/projects';
import { ResponsivePicture } from '../components/ResponsivePicture';
import './CollectionSection.css';

gsap.registerPlugin(ScrollTrigger);

interface CollectionSectionProps {
  onSelectProject: (project: ProjectCase) => void;
}

export function CollectionSection({ onSelectProject }: CollectionSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  // Desktop scroll-linked horizontal architectural gallery (native scroll untouched)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 992px)', () => {
      const track = trackRef.current;
      const pin = pinRef.current;
      const section = sectionRef.current;
      if (!track || !pin || !section) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(900, getDistance() * 1.05)}`,
          scrub: 0.7,
          pin: pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              PROJECTS.length - 1,
              Math.floor(self.progress * PROJECTS.length + 0.0001)
            );
            setActiveSlide(idx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  // Mobile native swipe tracking
  const handleMobileScroll = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = viewport.scrollLeft / maxScroll;
    setProgress(ratio);
    const idx = Math.min(PROJECTS.length - 1, Math.round(ratio * (PROJECTS.length - 1)));
    setActiveSlide(idx);
  };

  const scrollMobileTo = (index: number) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;
    viewport.scrollTo({
      left: card.offsetLeft - 20,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="collection"
      aria-labelledby="collection-title"
    >
      <div ref={pinRef} className="collection__pin">
        <div className="container collection__header">
          <div>
            <span className="eyebrow">05 · The Collection</span>
            <h2 id="collection-title" className="collection__title">
              Избранные проекты.
            </h2>
          </div>

          <div className="collection__header-right">
            <span className="collection__note">
              Демонстрационные кейсы вымышленного ателье
            </span>
            <div className="collection__progress-wrap" aria-hidden="true">
              <span className="collection__counter">
                0{activeSlide + 1} / 0{PROJECTS.length}
              </span>
              <div className="collection__progress-track">
                <div
                  className="collection__progress-fill"
                  style={{ transform: `scaleX(${Math.max(0.18, progress)})` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="collection__viewport"
          onScroll={handleMobileScroll}
        >
          <div ref={trackRef} className="collection__track">
            {PROJECTS.map((project) => (
              <article key={project.id} className="collection__card">
                <button
                  type="button"
                  className="collection__plate-btn"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Открыть кейс ${project.model}`}
                >
                  <div className="collection__plate">
                    <ResponsivePicture
                      id={project.imageId}
                      alt={project.imageAlt}
                      sizes="(max-width: 991px) 84vw, 54vw"
                      widths={[640, 1280]}
                    />
                  </div>
                  <span className="collection__plate-tag">{project.category}</span>
                </button>

                <div className="collection__meta">
                  <div className="collection__index-row">
                    <span className="collection__index">{project.index}</span>
                    <h3 className="collection__model">{project.model}</h3>
                  </div>
                  <p className="collection__summary">{project.summary}</p>
                  <button
                    type="button"
                    className="collection__inspect"
                    onClick={() => onSelectProject(project)}
                  >
                    Состав работ &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="container">
          <div className="collection__mobile-controls">
            <span className="collection__counter" style={{ textAlign: 'left' }}>
              0{activeSlide + 1} / 0{PROJECTS.length}
            </span>
            <div className="collection__mobile-nav">
              <button
                type="button"
                className="collection__arrow-btn"
                aria-label="Предыдущий проект"
                disabled={activeSlide === 0}
                onClick={() => scrollMobileTo(Math.max(0, activeSlide - 1))}
              >
                &larr;
              </button>
              <button
                type="button"
                className="collection__arrow-btn"
                aria-label="Следующий проект"
                disabled={activeSlide === PROJECTS.length - 1}
                onClick={() =>
                  scrollMobileTo(Math.min(PROJECTS.length - 1, activeSlide + 1))
                }
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
