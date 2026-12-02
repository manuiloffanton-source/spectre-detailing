import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, type ServiceSpec } from '../data/services';
import { ArchitecturalButton } from '../components/ArchitecturalButton';
import { ResponsivePicture } from '../components/ResponsivePicture';
import './CraftSection.css';

interface CraftSectionProps {
  onSelectServiceDetail: (service: ServiceSpec) => void;
  onOpenBooking: (serviceId: string) => void;
}

const MOBILE_SHORT_LABELS: Record<string, string> = {
  ppf: 'PPF',
  ceramic: 'Керамика',
  polishing: 'Полировка',
  interior: 'Салон',
};

export function CraftSection({
  onSelectServiceDetail,
  onOpenBooking,
}: CraftSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section id="craft" className="craft" aria-labelledby="craft-heading">
      <div className="container">
        <div className="craft__top">
          <div>
            <span className="eyebrow">03 · The Craft</span>
            <h2 id="craft-heading" className="craft__heading">
              Четыре дисциплины
              <br />
              ателье.
            </h2>
          </div>
          <p className="craft__intro">
            Выберите направление, чтобы изучить подход студии, этапы исполнения и визуальный характер каждой процедуры.
          </p>
        </div>

        {/* Dedicated Touch-First Mobile Selector */}
        <div className="craft__mobile-tabs" role="tablist" aria-label="Направления детейлинга">
          {SERVICES.map((service, idx) => (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`craft__mobile-tab ${
                idx === activeIndex ? 'craft__mobile-tab--active' : ''
              }`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="craft__mobile-tab-num">{service.number}</span>
              <span className="craft__mobile-tab-short">
                {MOBILE_SHORT_LABELS[service.id]}
              </span>
            </button>
          ))}
        </div>

        <div className="craft__layout">
          {/* Desktop Vertical Index + Active Editorial Details */}
          <div>
            <div className="craft__list" role="tablist" aria-label="Услуги SPECTRE">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`craft__row ${isActive ? 'craft__row--active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="craft__row-num">{service.number}</span>
                    <span className="craft__row-main">
                      <span className="craft__row-en">{service.enTitle}</span>
                      <span className="craft__row-title">{service.title}</span>
                    </span>
                    <span className="craft__row-arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                className="craft__active-copy"
                role="tabpanel"
                aria-label={activeService.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="craft__active-meta">
                  <span>{activeService.number} · {activeService.enTitle}</span>
                  <span>{activeService.duration}</span>
                </div>
                <h3 className="editorial-heading" style={{ fontSize: 'var(--text-h3)' }}>
                  {activeService.title}
                </h3>
                <p className="craft__active-desc">{activeService.shortDescription}</p>
                <div className="craft__active-actions">
                  <ArchitecturalButton
                    variant="primary"
                    onClick={() => onSelectServiceDetail(activeService)}
                  >
                    Подробнее об услуге
                  </ArchitecturalButton>
                  <ArchitecturalButton
                    variant="secondary"
                    showArrow={false}
                    onClick={() => onOpenBooking(activeService.id)}
                  >
                    Записаться
                  </ArchitecturalButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Synchronized Visual Stage with Masked Transitions */}
          <div className="craft__visual-col">
            <div className="craft__stage-header">
              <span>{activeService.enTitle}</span>
              <span className="craft__stage-index">
                {activeService.number} / 0{SERVICES.length}
              </span>
            </div>

            <div className={`craft__media-shell craft__media-shell--${activeService.aspectClass}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  className="craft__media-inner"
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.07 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 1.03 }}
                  transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ResponsivePicture
                    id={activeService.imageId}
                    alt={activeService.imageAlt}
                    sizes="(max-width: 991px) 100vw, 46vw"
                    widths={[640, 1280]}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="craft__stage-footer">
              <span>{activeService.warrantyNote}</span>
              <span>SPECTRE Spec</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
