import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES } from '../data/services';
import { ArchitecturalButton } from './ArchitecturalButton';
import './Drawers.css';

interface BookingDrawerProps {
  open: boolean;
  preselectedService?: string;
  onClose: () => void;
}

export function BookingDrawer({
  open,
  preselectedService,
  onClose,
}: BookingDrawerProps) {
  const [serviceId, setServiceId] = useState(preselectedService || 'ppf');
  const [vehicle, setVehicle] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setServiceId(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setVehicle('');
    setName('');
    setContact('');
    setComment('');
    onClose();
  };

  const selectedService = SERVICES.find((s) => s.id === serviceId);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={handleResetAndClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-drawer-title"
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drawer-panel__head">
              <span className="eyebrow">Предварительная запись</span>
              <button
                type="button"
                className="drawer-panel__close"
                onClick={handleResetAndClose}
                aria-label="Закрыть окно записи"
              >
                <span>Закрыть</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="drawer-panel__body">
              {submitted ? (
                <div className="booking-success">
                  <span className="booking-success__mark">Демо-заявка сформирована</span>
                  <h2 id="booking-drawer-title" className="drawer-panel__title">
                    Запрос зафиксирован в предпросмотре.
                  </h2>
                  <p className="editorial-copy">
                    Направление: <strong style={{ color: 'var(--color-ivory)' }}>{selectedService?.title}</strong>
                    {vehicle ? ` · Автомобиль: ${vehicle}` : ''}.
                  </p>
                  <p className="booking-notice">
                    SPECTRE — демонстрационный концепт-проект вымышленной детейлинг-студии. На этапе Phase 01 форма работает локально в браузере без передачи данных на сервер.
                  </p>
                  <ArchitecturalButton variant="primary" onClick={handleResetAndClose}>
                    Вернуться на сайт
                  </ArchitecturalButton>
                </div>
              ) : (
                <>
                  <div>
                    <h2 id="booking-drawer-title" className="drawer-panel__title">
                      Записаться на детейлинг
                    </h2>
                    <p className="editorial-copy" style={{ marginTop: '0.75rem' }}>
                      Укажите модель автомобиля и интересующее направление. В реальной коммерческой версии заявка поступает напрямую мастеру-консультанту ателье.
                    </p>
                  </div>

                  <form className="booking-form" onSubmit={handleSubmit}>
                    <label className="booking-field">
                      <span className="booking-field__label">Направление</span>
                      <select
                        className="booking-field__select"
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.number} — {service.title}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="booking-field">
                      <span className="booking-field__label">Марка и модель автомобиля</span>
                      <input
                        type="text"
                        required
                        className="booking-field__input"
                        placeholder="Например, Porsche 911 Carrera"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                      />
                    </label>

                    <label className="booking-field">
                      <span className="booking-field__label">Ваше имя</span>
                      <input
                        type="text"
                        required
                        className="booking-field__input"
                        placeholder="Как к вам обращаться"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>

                    <label className="booking-field">
                      <span className="booking-field__label">Телефон или Telegram</span>
                      <input
                        type="text"
                        required
                        className="booking-field__input"
                        placeholder="+7 (___) ___-__-__ или @username"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                      />
                    </label>

                    <label className="booking-field">
                      <span className="booking-field__label">Пожелания по уходу (необязательно)</span>
                      <textarea
                        className="booking-field__textarea"
                        placeholder="Состояние ЛКП, желаемый формат защиты, удобные даты"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                      />
                    </label>

                    <p className="booking-notice">
                      Демонстрационная форма портфолио-концепта SPECTRE. Персональные данные не отправляются и не сохраняются на внешнем сервере.
                    </p>

                    <ArchitecturalButton type="submit" variant="primary">
                      Подтвердить демо-запись
                    </ArchitecturalButton>
                  </form>
                </>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
