import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ResponsivePicture } from '../components/ResponsivePicture';
import './PhilosophySection.css';

const PILLARS = [
  {
    num: 'I',
    title: 'Оптическая чистота',
    text: 'Работаем с отражением света так же тщательно, как архитектор работает с плоскостью бетона и стекла.',
  },
  {
    num: 'II',
    title: 'Инженерная деликатность',
    text: 'Сохраняем заводскую толщину лака, точность зазоров и естественную матовую фактуру материалов салона.',
  },
  {
    num: 'III',
    title: 'Контролируемая среда',
    text: 'Температурный режим, фильтрация воздуха и калиброванный инспекционный свет исключают случайный результат.',
  },
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Independent editorial typography & layered photo parallax
  const primaryPhotoY = useTransform(scrollYProgress, [0, 1], [36, -42]);
  const detailPhotoY = useTransform(scrollYProgress, [0, 1], [72, -78]);
  const headlineShiftX = useTransform(scrollYProgress, [0, 1], [18, -22]);

  return (
    <section id="philosophy" ref={sectionRef} className="philosophy" aria-labelledby="philosophy-title">
      <div className="container">
        <div className="philosophy__header">
          <span className="eyebrow">02 · The Philosophy</span>
          <span className="philosophy__code">Monolith Discipline · Light &amp; Surface</span>
        </div>

        <div className="philosophy__statement-wrap">
          <h2 id="philosophy-title" className="philosophy__statement">
            <motion.span
              className="philosophy__line"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              Совершенство
            </motion.span>
            <motion.span
              className="philosophy__line philosophy__line--offset"
              style={{ x: headlineShiftX }}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              начинается
            </motion.span>
            <motion.span
              className="philosophy__line philosophy__line--end"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              с деталей.
            </motion.span>
          </h2>
        </div>

        <div className="philosophy__spread">
          <motion.figure className="philosophy__primary-figure" style={{ y: primaryPhotoY }}>
            <motion.div
              className="media-frame philosophy__primary-frame"
              initial={{ clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.6 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <ResponsivePicture
                id="philosophy-main"
                alt="Крупный план заднего крыла и тонкой красной LED-линии фонаря тёмно-синего Porsche 911"
                sizes="(max-width: 767px) 100vw, 50vw"
                widths={[640, 1280]}
              />
            </motion.div>
            <figcaption className="philosophy__caption">
              <span>Оптика и геометрия кузова</span>
              <span>Fig. 02.1</span>
            </figcaption>
          </motion.figure>

          <div className="philosophy__editorial-col">
            <motion.div
              className="philosophy__manifesto"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="philosophy__lead">
                Детейлинг в SPECTRE — не поток и не косметическая маскировка, а спокойная ремесленная работа с формой, светом и материалом.
              </p>
              <p className="editorial-copy">
                Каждый автомобиль воспринимается как архитектурный объект. Мы убираем визуальный шум с поверхности лака, защищаем грани полиуретаном с невидимым подворотом и доводим фактуру салона до первоначальной тишины.
              </p>
            </motion.div>

            <motion.figure className="philosophy__detail-figure" style={{ y: detailPhotoY }}>
              <motion.div
                className="media-frame philosophy__detail-frame"
                initial={{ clipPath: 'inset(0% 0% 16% 0%)', opacity: 0.55 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <ResponsivePicture
                  id="philosophy-detail"
                  alt="Макро-съёмка гидрофобных капель воды и тёплого отражения на тёмно-синем металлическом лаке рядом с металлическим молдингом"
                  sizes="(max-width: 767px) 80vw, 35vw"
                  widths={[640, 1280]}
                />
              </motion.div>
              <figcaption className="philosophy__caption">
                <span>Гидрофобный слой · Макро</span>
                <span>Fig. 02.2</span>
              </figcaption>
            </motion.figure>
          </div>

          <div className="philosophy__pillars">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.num}
                className="philosophy__pillar"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="philosophy__pillar-num">{pillar.num}</span>
                <h3 className="philosophy__pillar-title">{pillar.title}</h3>
                <p className="philosophy__pillar-text">{pillar.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
