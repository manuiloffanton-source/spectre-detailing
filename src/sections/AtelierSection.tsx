import { motion } from 'motion/react';
import { NAV_ITEMS } from '../data/navigation';
import { ArchitecturalButton } from '../components/ArchitecturalButton';
import { BrandMark } from '../components/BrandMark';
import { ResponsivePicture } from '../components/ResponsivePicture';
import './AtelierSection.css';

interface AtelierSectionProps {
  onOpenBooking: () => void;
}

export function AtelierSection({ onOpenBooking }: AtelierSectionProps) {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="atelier" className="atelier" aria-labelledby="atelier-title">
      <div className="container">
        <div className="atelier__top">
          <span className="eyebrow eyebrow--light">06 · The Atelier</span>
          <span className="atelier__meta-code">Concrete · Glass · Precision Light</span>
        </div>

        <div className="atelier__hero-grid">
          <motion.h2
            id="atelier-title"
            className="atelier__headline"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            Уход, <em>достойный</em>
            <br />
            вашего автомобиля.
          </motion.h2>

          <motion.div
            className="atelier__copy-block"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="atelier__text">
              Светлое пространство бетона, стекла и направленного инспекционного света. Приём по предварительной записи, чтобы уделить вашему автомобилю неразделённое внимание.
            </p>
            <div className="atelier__actions">
              <ArchitecturalButton variant="obsidian" onClick={onOpenBooking}>
                Записаться на детейлинг
              </ArchitecturalButton>
              <ArchitecturalButton
                variant="ghost-light"
                showArrow={false}
                href="#craft"
                onClick={() => scrollToSection('craft')}
              >
                Выбрать услугу
              </ArchitecturalButton>
            </div>
          </motion.div>
        </div>

        <motion.figure
          className="atelier__studio-frame"
          initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.7 }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <ResponsivePicture
            id="atelier-studio"
            alt="Интерьер современной светлой детейлинг-студии из бетона, стекла и металла с тёмно-синим Porsche 911 и профессиональным оборудованием"
            sizes="100vw"
            widths={[640, 1280, 1920]}
          />
        </motion.figure>

        <div className="atelier__details-strip">
          <div>
            <span className="atelier__detail-label">Формат приёма</span>
            <p className="atelier__detail-value">Закрытое ателье по записи</p>
            <p className="atelier__detail-sub">
              Индивидуальный осмотр ЛКП, подбор защитного комплекса и фиксированный график работ.
            </p>
          </div>
          <div>
            <span className="atelier__detail-label">Режим работы (концепт)</span>
            <p className="atelier__detail-value">Пн – Сб · 10:00 — 21:00</p>
            <p className="atelier__detail-sub">
              Выдача и приём автомобилей в вечернее время согласовываются индивидуально.
            </p>
          </div>
          <div>
            <span className="atelier__detail-label">Архитектура проекта</span>
            <p className="atelier__detail-value">Phase 01 · Cinematic Monolith</p>
            <p className="atelier__detail-sub">
              Подготовлено к расширению каталогом услуг, калькулятором стоимости и системой заявок.
            </p>
          </div>
        </div>

        <footer className="site-footer">
          <div className="site-footer__brand-col">
            <BrandMark variant="full" tone="dark" />
            <p className="site-footer__disclaimer">
              Демонстрационный портфолио-проект вымышленной автомобильной детейлинг-студии SPECTRE — Automotive Atelier. Сайт создан для презентации уровня арт-дирекшна, типографики, motion-дизайна и frontend-разработки и не представляет действующий детейлинг-центр.
            </p>
          </div>

          <div className="site-footer__nav-col">
            <nav className="site-footer__links" aria-label="Навигация в подвале">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.sectionId}
                  href={item.href}
                  className="site-footer__link"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.sectionId);
                  }}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                className="site-footer__link"
                onClick={onOpenBooking}
              >
                Записаться
              </button>
            </nav>
          </div>

          <div className="site-footer__bottom">
            <span>SPECTRE · AUTOMOTIVE ATELIER</span>
            <span>CONCEPT PORTFOLIO SHOWCASE · PHASE 01</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
