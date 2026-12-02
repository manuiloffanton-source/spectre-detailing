import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ServiceSpec } from '../data/services';
import { ArchitecturalButton } from './ArchitecturalButton';
import { ResponsivePicture } from './ResponsivePicture';
import './Drawers.css';

interface ServiceDetailDrawerProps {
  service: ServiceSpec | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export function ServiceDetailDrawer({
  service,
  onClose,
  onBookService,
}: ServiceDetailDrawerProps) {
  useEffect(() => {
    if (!service) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drawer-panel__head">
              <span className="eyebrow">
                {service.number} · {service.enTitle}
              </span>
              <button
                type="button"
                className="drawer-panel__close"
                onClick={onClose}
                aria-label="Закрыть описание услуги"
              >
                <span>Закрыть</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="drawer-panel__body">
              <div>
                <h2 id="service-drawer-title" className="drawer-panel__title">
                  {service.title}
                </h2>
                <p className="editorial-copy" style={{ marginTop: '0.9rem' }}>
                  {service.fullDescription}
                </p>
              </div>

              <div className="media-frame drawer-media">
                <ResponsivePicture
                  id={service.imageId}
                  alt={service.imageAlt}
                  sizes="(max-width: 767px) 100vw, 520px"
                  widths={[640, 1280]}
                />
              </div>

              <div className="drawer-panel__meta-row">
                <div>
                  <span className="drawer-meta__label">Срок выполнения</span>
                  <span className="drawer-meta__value">{service.duration}</span>
                </div>
                <div>
                  <span className="drawer-meta__label">Стандарт исполнения</span>
                  <span className="drawer-meta__value">{service.warrantyNote}</span>
                </div>
              </div>

              <div>
                <span className="drawer-meta__label" style={{ marginBottom: '0.85rem' }}>
                  Состав работ
                </span>
                <ul className="drawer-list">
                  {service.deliverables.map((item) => (
                    <li key={item} className="drawer-list__item">
                      <span className="drawer-list__dash" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="drawer-meta__label" style={{ marginBottom: '0.85rem' }}>
                  Регламент студии
                </span>
                <div className="drawer-steps">
                  {service.processSteps.map((step) => (
                    <div key={step.index} className="drawer-step">
                      <span className="drawer-step__num">{step.index}</span>
                      <div>
                        <p className="drawer-step__title">{step.title}</p>
                        <p className="drawer-step__detail">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <ArchitecturalButton
                variant="primary"
                onClick={() => {
                  onClose();
                  onBookService(service.id);
                }}
              >
                Записаться на {service.title.toLowerCase()}
              </ArchitecturalButton>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
