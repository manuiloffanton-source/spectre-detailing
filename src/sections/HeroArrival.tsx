import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArchitecturalButton } from '../components/ArchitecturalButton';
import { ResponsivePicture } from '../components/ResponsivePicture';
import './HeroArrival.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroArrivalProps {
  onOpenBooking: () => void;
}

const HEADLINE_LINES = [
  { text: 'Искусство', italic: false },
  { text: 'автомобильного', italic: true },
  { text: 'ухода.', italic: false },
];

export function HeroArrival({ onOpenBooking }: HeroArrivalProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const baseMediaRef = useRef<HTMLDivElement>(null);
  const closeupLayerRef = useRef<HTMLDivElement>(null);
  const closeupMediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: isMobile ? '+=115%' : '+=155%',
          scrub: 0.65,
          pin: stage,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: Optical push-in on Hero composition + editorial typography exits through clip-path mask
      tl.to(
        baseMediaRef.current,
        {
          scale: isMobile ? 1.09 : 1.12,
          yPercent: isMobile ? -2 : -3,
          ease: 'none',
          duration: 0.55,
        },
        0
      )
        .to(
          contentRef.current,
          {
            yPercent: -8,
            opacity: 0,
            clipPath: 'inset(0% 0% 24% 0%)',
            ease: 'power2.in',
            duration: 0.36,
          },
          0.06
        )
        // Phase 2: Architectural vertical aperture reveals close-up of the Porsche 911
        .fromTo(
          closeupLayerRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'power2.inOut',
            duration: 0.52,
          },
          0.32
        )
        .fromTo(
          closeupMediaRef.current,
          { scale: 1.13 },
          {
            scale: 1.0,
            ease: 'none',
            duration: 0.62,
          },
          0.32
        )
        // Phase 3: Chapter bridge caption settles cleanly before releasing into The Philosophy
        .fromTo(
          captionRef.current,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            duration: 0.22,
          },
          0.72
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="arrival" ref={sectionRef} className="hero-arrival" aria-label="SPECTRE — Главный экран">
      <div ref={stageRef} className="hero-stage">
        {/* Base Nocturnal Architectural Photograph */}
        <div className="hero-layer hero-layer--base">
          <div ref={baseMediaRef} style={{ width: '100%', height: '100%' }}>
            <motion.div
              style={{ width: '100%', height: '100%' }}
              initial={{ scale: 1.055, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <ResponsivePicture
                id="hero-desktop"
                mobileId="hero-mobile"
                alt="Тёмно-синий металлический Porsche 911 под монументальным бетонным навесом на мокром асфальте в сумерках"
                sizes="100vw"
                className="hero-picture"
                priority
              />
            </motion.div>
          </div>
          <div className="hero-vignette" />
        </div>

        {/* Scroll-Revealed Architectural Close-Up */}
        <div ref={closeupLayerRef} className="hero-layer hero-layer--closeup" aria-hidden="true">
          <div ref={closeupMediaRef} style={{ width: '100%', height: '100%' }}>
            <ResponsivePicture
              id="hero-closeup"
              alt="Крупный план переднего крыла, LED-оптики и глубокого тёмно-синего лака Porsche 911"
              sizes="100vw"
              className="hero-picture hero-picture--closeup"
            />
          </div>
          <div className="hero-closeup-scrim" />
        </div>

        {/* Editorial Hero Typography & CTAs */}
        <div ref={contentRef} className="container hero-content-wrap">
          <motion.div
            className="hero-top-meta"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">01 · The Arrival</span>
            <span className="hero-coords">Cinematic Monolith · Concept Studio</span>
          </motion.div>

          <div className="hero-main-grid">
            <div className="hero-copy-block">
              <h1 className="hero-headline">
                {HEADLINE_LINES.map((line, index) => (
                  <span
                    key={line.text}
                    className={`hero-headline__line ${
                      line.italic ? 'hero-headline__line--italic' : ''
                    }`}
                  >
                    <motion.span
                      style={{ display: 'block' }}
                      initial={{ y: '108%', opacity: 0.15 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.12 + index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {line.text}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                Премиальная защита и восстановление автомобилей. Внимание к каждой детали.
              </motion.p>

              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArchitecturalButton variant="primary" onClick={onOpenBooking}>
                  Записаться на детейлинг
                </ArchitecturalButton>
                <ArchitecturalButton
                  variant="secondary"
                  showArrow={false}
                  href="#collection"
                  onClick={scrollToCollection}
                >
                  Смотреть работы
                </ArchitecturalButton>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="hero-bottom-bar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-status">
              <span>SPECTRE · Automotive Atelier</span>
              <span aria-hidden="true">/</span>
              <span>Концепт-проект</span>
            </div>
            <div className="hero-scroll-cue" aria-hidden="true">
              <span>Листайте вниз</span>
              <span className="hero-scroll-cue__line" />
            </div>
          </motion.div>
        </div>

        {/* Scroll Transition Caption */}
        <div ref={captionRef} className="hero-closeup-caption" aria-hidden="true">
          <div className="container hero-closeup-caption__inner">
            <p className="hero-closeup-caption__title">
              Архитектурная точность
              <br />
              в каждом отражении.
            </p>
            <span className="hero-closeup-caption__note">
              01 → 02 · Precision In Every Detail
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
