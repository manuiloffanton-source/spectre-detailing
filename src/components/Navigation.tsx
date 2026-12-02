import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS } from '../data/navigation';
import { BrandMark } from './BrandMark';
import { ArchitecturalButton } from './ArchitecturalButton';
import './Navigation.css';

interface NavigationProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export function Navigation({ onOpenBooking }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [inLightZone, setInLightZone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const atelier = document.getElementById('atelier');
      if (atelier) {
        const rect = atelier.getBoundingClientRect();
        setInLightZone(rect.top <= 76);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const tone = inLightZone ? 'dark' : 'light';

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'site-header--scrolled' : ''} ${
          inLightZone ? 'site-header--light-zone' : ''
        }`}
      >
        <div className="container site-header__inner">
          <a
            href="#arrival"
            className="site-header__brand"
            aria-label="SPECTRE Automotive Atelier — в начало"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="site-header__brand-desktop">
              <BrandMark variant="full" tone={tone} />
            </span>
            <span className="site-header__brand-mobile">
              <BrandMark variant="compact" tone={tone} />
            </span>
          </a>

          <nav className="site-header__nav" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.sectionId}
                href={item.href}
                className="site-header__link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.sectionId);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <ArchitecturalButton
              variant={inLightZone ? 'obsidian' : 'primary'}
              className="site-header__cta"
              showArrow={false}
              onClick={() => onOpenBooking()}
            >
              Записаться
            </ArchitecturalButton>

            <button
              type="button"
              className="site-header__menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Открыть меню навигации"
              onClick={() => setMenuOpen(true)}
            >
              <span>Меню</span>
              <span className="site-header__burger" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Навигация по сайту SPECTRE"
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.96 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.96 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu__top">
              <BrandMark variant="compact" tone="light" />
              <button
                type="button"
                className="mobile-menu__close"
                onClick={() => setMenuOpen(false)}
                aria-label="Закрыть меню"
              >
                <span>Закрыть</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.sectionId}
                  className="mobile-menu__item"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.14 + idx * 0.06,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={item.href}
                    className="mobile-menu__link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.sectionId);
                    }}
                  >
                    <span className="mobile-menu__label">{item.label}</span>
                    <span className="mobile-menu__index">0{idx + 1}</span>
                  </a>
                </motion.div>
              ))}
            </nav>

            <div className="mobile-menu__footer">
              <ArchitecturalButton
                variant="primary"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
              >
                Записаться на детейлинг
              </ArchitecturalButton>
              <p className="mobile-menu__meta">
                SPECTRE · Automotive Atelier · Концепт-проект вымышленной студии
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
