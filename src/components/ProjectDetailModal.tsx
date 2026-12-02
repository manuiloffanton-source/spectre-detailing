import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectCase } from '../data/projects';
import { ArchitecturalButton } from './ArchitecturalButton';
import { ResponsivePicture } from './ResponsivePicture';
import './Drawers.css';

interface ProjectDetailModalProps {
  project: ProjectCase | null;
  onClose: () => void;
  onBookService: (serviceId: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onBookService,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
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
            aria-labelledby="project-modal-title"
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drawer-panel__head">
              <span className="eyebrow">Кейс {project.index} · The Collection</span>
              <button
                type="button"
                className="drawer-panel__close"
                onClick={onClose}
                aria-label="Закрыть карточку проекта"
              >
                <span>Закрыть</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="drawer-panel__body">
              <div>
                <h2 id="project-modal-title" className="drawer-panel__title">
                  {project.model}
                </h2>
                <p
                  className="drawer-meta__label"
                  style={{ marginTop: '0.5rem', marginBottom: 0 }}
                >
                  {project.edition}
                </p>
              </div>

              <div className="media-frame drawer-media">
                <ResponsivePicture
                  id={project.imageId}
                  alt={project.imageAlt}
                  sizes="(max-width: 767px) 100vw, 520px"
                  widths={[640, 1280]}
                />
              </div>

              <p className="editorial-copy">{project.summary}</p>

              <div className="drawer-panel__meta-row">
                <div>
                  <span className="drawer-meta__label">Категория</span>
                  <span className="drawer-meta__value">{project.category}</span>
                </div>
                <div>
                  <span className="drawer-meta__label">Исполнение</span>
                  <span className="drawer-meta__value">{project.finishNote}</span>
                </div>
              </div>

              <div>
                <span className="drawer-meta__label" style={{ marginBottom: '0.85rem' }}>
                  Выполненный комплекс (демонстрационный кейс)
                </span>
                <ul className="drawer-list">
                  {project.scope.map((item) => (
                    <li key={item} className="drawer-list__item">
                      <span className="drawer-list__dash" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="booking-notice">
                Демонстрационный кейс вымышленного бренда SPECTRE, иллюстрирующий формат презентации портфолио студии.
              </p>

              <ArchitecturalButton
                variant="primary"
                onClick={() => {
                  onClose();
                  onBookService(project.serviceId);
                }}
              >
                Подобрать аналогичный комплекс
              </ArchitecturalButton>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
