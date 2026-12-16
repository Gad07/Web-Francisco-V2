import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import FooterNav from '../components/FooterNav.jsx';
import { useI18n } from '../i18n/index.jsx';
import {
  ChevronDown,
  MapPin,
  Calendar,
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
} from 'lucide-react';

const EASE_LUX = [0.16, 1, 0.3, 1];

export default function Training() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState('siembra');
  const [activeRetoTab, setActiveRetoTab] = useState('ambientales');
  const [activeMetaTab, setActiveMetaTab] = useState('reforestacion');
  const [reforestacionFilter, setReforestacionFilter] = useState('todas');
  const contentRef = useRef(null);

  const tabs = [
    { id: 'siembra', label: { es: 'Siembra', en: 'Planting' } },
    { id: 'beneficios', label: { es: 'Beneficios', en: 'Benefits' } },
    { id: 'retos', label: { es: 'Retos', en: 'Challenges' } },
    { id: 'metas', label: { es: 'Metas', en: 'Goals' } },
    { id: 'reforestaciones', label: { es: 'Reforestaciones', en: 'Reforestations' }, hasDropdown: true },
    { id: 'aua2025', label: { es: 'AuA 2025', en: 'AuA 2025' } },
  ];

  const heroCards = [
    {
      id: 'siembra',
      tag: { es: '01 · SIEMBRA', en: '01 · PLANTING' },
      title: { es: 'Agroforestería regenerativa', en: 'Regenerative agroforestry' },
      metric: '+43,776 kg',
      metricLabel: { es: 'cosecha documentada', en: 'documented harvest' },
      img: '/images/wess/milpa-chinampera.webp',
      pos: 'center 35%',
    },
    {
      id: 'beneficios',
      tag: { es: '02 · BENEFICIOS', en: '02 · BENEFITS' },
      title: { es: 'Humedales y salud del suelo', en: 'Wetlands & soil health' },
      metric: '216.41 ha',
      metricLabel: { es: 'meta de restauración 2030', en: '2030 restoration target' },
      img: '/images/segunda-revision/pex_080815_030.jpg',
      pos: 'center 55%',
    },
    {
      id: 'aua2025',
      tag: { es: '03 · COMUNIDAD', en: '03 · COMMUNITY' },
      title: { es: 'Reforestación y donadores', en: 'Reforestation & donors' },
      metric: '157,411',
      metricLabel: { es: 'árboles proyectados', en: 'projected trees' },
      img: '/images/wess/identidad-comunidad-territorio.webp',
      pos: 'center 35%',
    },
  ];

  const siembraResults = [
    { val: '1,000', unit: 'kg', label: { es: 'Garbanzo', en: 'Chickpea' } },
    { val: '8,000', unit: 'kg', label: { es: 'Maíz negro', en: 'Black corn' } },
    { val: '12,000', unit: 'kg', label: { es: 'Maíz belatovo', en: 'Belatovo corn' } },
    { val: '8,000', unit: 'kg', label: { es: 'Maíz amarillo', en: 'Yellow corn' } },
    { val: '13,000', unit: 'kg', label: { es: 'Maíz blanco', en: 'White corn' } },
    { val: '1,776', unit: 'kg', label: { es: 'Frijol', en: 'Beans' } },
  ];

  const beneficiosEcologicos = [
    { es: 'Mejora de la biodiversidad', en: 'Biodiversity enhancement' },
    { es: 'Salud del suelo', en: 'Soil health' },
    { es: 'Cultivo de agua', en: 'Water harvesting' },
    { es: 'Mitigación de cambio climático', en: 'Climate change mitigation' },
    { es: 'Mejora de la calidad del aire', en: 'Air quality improvement' },
    { es: 'Regulación del clima local', en: 'Local climate regulation' },
  ];

  const retosData = {
    ambientales: {
      label: { es: 'AMBIENTALES', en: 'ENVIRONMENTAL' },
      image: '/images/wess/identidad-comunidad-territorio.webp',
      pos: 'center 35%',
      items: [
        { num: '1.1', text: { es: 'Restaurar suelos erosionados en el Valle de Ocotlán.', en: 'Restore eroded soils in the Ocotlán Valley.' } },
        { num: '1.2', text: { es: 'Mantener las reforestaciones a largo plazo.', en: 'Maintain reforestations over the long term.' } },
        { num: '1.3', text: { es: 'Escasez de agua y alteración del ciclo hidrológico en épocas de sequía.', en: 'Water scarcity and disruption of the hydrological cycle during droughts.' } },
        { num: '1.4', text: { es: 'Combatir incendios forestales de manera oportuna.', en: 'Combat wildfires in a timely manner.' } },
        { num: '1.5', text: { es: 'Asegurar la supervivencia de plantaciones y controlar plagas y enfermedades.', en: 'Ensure plantation survival and control pests and diseases.' } },
      ],
    },
    sostenibilidad: {
      label: { es: 'SOSTENIBILIDAD', en: 'SUSTAINABILITY' },
      image: '/images/wess/milpa-chinampera.webp',
      pos: 'center 40%',
      items: [
        { num: '1.1', text: { es: 'Producir suficiente planta en el vivero para cumplir con las metas.', en: 'Produce enough seedlings in the nursery to meet targets.' } },
        { num: '1.2', text: { es: 'Mejorar la infraestructura del vivero y aumentar la capacidad de producción.', en: 'Improve nursery infrastructure and increase production capacity.' } },
        { num: '1.3', text: { es: 'Invertir tiempo, mano de obra y recursos para garantizar la supervivencia de las plantas.', en: 'Invest time, labor and resources to ensure plant survival.' } },
        { num: '1.4', text: { es: 'Certificar microbosques para vender bonos de carbono.', en: 'Certify microforests to issue carbon credits.' } },
      ],
    },
    culturales: {
      label: { es: 'CULTURALES', en: 'CULTURAL' },
      image: '/images/wess/educacion-para-la-sostenibilidad.webp',
      pos: 'center 30%',
      items: [
        { num: '1.1', text: { es: 'Capacitar a personas locales y voluntarios en técnicas adecuadas de reforestación.', en: 'Train local people and volunteers in proper reforestation techniques.' } },
        { num: '1.2', text: { es: 'Fomentar la concientización y dignificación del campo.', en: 'Foster awareness and dignification of rural agricultural work.' } },
        { num: '1.3', text: { es: 'Superar la resistencia al cambio debido a la percepción de resultados lentos y beneficios no inmediatos.', en: 'Overcome resistance to change due to the perception of slow results and non-immediate benefits.' } },
      ],
    },
  };

  const metasData = {
    reforestacion: {
      label: { es: 'REFORESTACIÓN Y RESTAURACIÓN DE ECOSISTEMAS', en: 'REFORESTATION & ECOSYSTEM RESTORATION' },
      image: '/images/segunda-revision/pex_ms_1.jpg',
      pos: 'center 45%',
      items: [
        {
          num: '1.1',
          parts: {
            es: [
              { text: 'Reforestar ' },
              { text: '120 hectáreas', bold: true },
              { text: ' adicionales para alcanzar un total de ' },
              { text: '216.41 hectáreas', bold: true },
              { text: ' para 2030.' },
            ],
            en: [
              { text: 'Reforest an additional ' },
              { text: '120 hectares', bold: true },
              { text: ' to reach a total of ' },
              { text: '216.41 hectares', bold: true },
              { text: ' by 2030.' },
            ],
          },
        },
        {
          num: '1.2',
          parts: {
            es: [
              { text: 'Sembrar ' },
              { text: '108,000 árboles', bold: true },
              { text: ' hasta ' },
              { text: '2028', bold: true },
              { text: ', alcanzando ' },
              { text: '157,411 árboles', bold: true },
              { text: ' sembrados.' },
            ],
            en: [
              { text: 'Plant ' },
              { text: '108,000 trees', bold: true },
              { text: ' through ' },
              { text: '2028', bold: true },
              { text: ', reaching ' },
              { text: '157,411 trees', bold: true },
              { text: ' planted.' },
            ],
          },
        },
      ],
    },
    copal: {
      label: { es: 'CONSERVACIÓN DEL COPAL', en: 'COPAL CONSERVATION' },
      image: '/images/wess/semillas-nativas-conservacion.webp',
      pos: 'center 28%',
      items: [
        {
          num: '1.1',
          parts: {
            es: [
              { text: 'Aumentar la población de copal en un ' },
              { text: '30%', bold: true },
              { text: ' para ' },
              { text: '2030', bold: true },
              { text: ' mediante un plan específico.' },
            ],
            en: [
              { text: 'Increase the copal population by ' },
              { text: '30%', bold: true },
              { text: ' by ' },
              { text: '2030', bold: true },
              { text: ' through a dedicated conservation plan.' },
            ],
          },
        },
        {
          num: '1.2',
          parts: {
            es: [{ text: 'Mejorar el vivero para propagar copal y otras especies nativas.' }],
            en: [{ text: 'Upgrade the nursery to propagate copal and other native species.' }],
          },
        },
        {
          num: '1.3',
          parts: {
            es: [{ text: 'Crear un jardín etnobotánico especializado en burseras.' }],
            en: [{ text: 'Create an ethnobotanical garden specialized in Bursera species.' }],
          },
        },
      ],
    },
    incendios: {
      label: { es: 'PREVENCIÓN Y MANEJO DE INCENDIOS', en: 'FIRE PREVENTION & MANAGEMENT' },
      image: '/images/segunda-revision/cempa_2.jpg',
      pos: 'center 42%',
      items: [
        {
          num: '1.1',
          parts: {
            es: [
              { text: 'Desarrollar un programa de prevención con ' },
              { text: 'estaciones de vigilancia e instruir a 200 personas', bold: true },
              { text: ' locales en técnicas de manejo de incendios para 2026.' },
            ],
            en: [
              { text: 'Develop a prevention program with ' },
              { text: 'monitoring stations and train 200 local people', bold: true },
              { text: ' in wildfire management techniques by 2026.' },
            ],
          },
        },
      ],
    },
    erosion: {
      label: { es: 'CONTROL DE LA EROSIÓN DEL SUELO', en: 'SOIL EROSION CONTROL' },
      image: '/images/segunda-revision/pex_080815_030.jpg',
      pos: 'center 55%',
      items: [
        {
          num: '1.1',
          parts: {
            es: [
              { text: 'Implementar técnicas de control de erosión ' },
              { text: 'en el 75% de las áreas reforestadas para 2028', bold: true },
              { text: '.' },
            ],
            en: [
              { text: 'Implement soil erosion control techniques ' },
              { text: 'across 75% of reforested areas by 2028', bold: true },
              { text: '.' },
            ],
          },
        },
      ],
    },
    evaluaciones: {
      label: { es: 'EVALUACIONES Y CERTIFICACIONES', en: 'ASSESSMENTS & CERTIFICATIONS' },
      image: '/images/segunda-revision/monitoreo_aves.jpg',
      pos: 'center 35%',
      items: [
        {
          num: '1.1',
          parts: {
            es: [{ text: 'Establecer un sistema de monitoreo ambiental continuo con informes anuales y ajustes estratégicos.' }],
            en: [{ text: 'Establish a continuous environmental monitoring system with annual reports and strategic adjustments.' }],
          },
        },
        {
          num: '1.2',
          parts: {
            es: [
              { text: 'Certificar microbosques para ' },
              { text: 'emitir bonos de carbono', bold: true },
              { text: '.' },
            ],
            en: [
              { text: 'Certify microforests to ' },
              { text: 'issue carbon credits', bold: true },
              { text: '.' },
            ],
          },
        },
        {
          num: '1.3',
          parts: {
            es: [
              { text: 'Crear una UMA ' },
              { text: '(Unidad de Manejo Ambiental)', bold: true },
              { text: '.' },
            ],
            en: [
              { text: 'Establish an official UMA ' },
              { text: '(Environmental Management Unit)', bold: true },
              { text: '.' },
            ],
          },
        },
      ],
    },
  };

  const reforestacionesItems = [
    {
      id: 'ref-2025-1',
      year: '2025',
      title: { es: 'Jornada Comunitaria de Restauración Lacustre', en: 'Community Wetland Restoration Drive' },
      location: { es: 'Zona Chinampera · Xochimilco y Valle de Ocotlán', en: 'Chinampa Zone · Xochimilco & Ocotlán Valley' },
      date: { es: 'Temporada de lluvias 2025', en: '2025 Rainy Season' },
      trees: '7,634+',
      desc: {
        es: 'Plantación participativa de especies nativas, copal y árboles forestales con brigadas locales y voluntariado corporativo para restaurar conectividad ecológica y retención hídrica.',
        en: 'Participatory planting of native species, copal and forest trees with local brigades and corporate volunteers to restore ecological connectivity and water retention.',
      },
      img: '/images/wess/identidad-comunidad-territorio.webp',
    },
    {
      id: 'ref-2025-2',
      year: '2025',
      title: { es: 'Sistemas Agroforestales y Corredores Polinizadores', en: 'Agroforestry Systems & Pollinator Corridors' },
      location: { es: 'Parcelas Chinamperas y Bordos Agrícolas', en: 'Chinampa Plots & Agricultural Edges' },
      date: { es: 'Ciclo productivo 2025', en: '2025 Productive Cycle' },
      trees: '3,200+',
      desc: {
        es: 'Integración de barreras vivas, flora melífera y cultivos de milpa para reducir la erosión eólica e hídrica y fortalecer la agrobiodiversidad.',
        en: 'Integration of living barriers, melliferous flora and milpa crops to reduce wind and water erosion while strengthening agrobiodiversity.',
      },
      img: '/images/segunda-revision/cempa_2.jpg',
    },
    {
      id: 'ref-2024-1',
      year: '2024',
      title: { es: 'Talleres de Viverismo y Cuidado Post-Plantación', en: 'Nursery Workshops & Post-Planting Care' },
      location: { es: 'Suelo de Conservación · CDMX', en: 'Conservation Land · Mexico City' },
      date: { es: 'Jornadas 2024', en: '2024 Campaigns' },
      trees: '4,500+',
      desc: {
        es: 'Capacitación técnica a familias productoras y jóvenes voluntarios en propagación de germoplasma criollo, riego eficiente y seguimiento de supervivencia.',
        en: 'Technical training for farming families and youth volunteers in heirloom germplasm propagation, efficient irrigation and survival monitoring.',
      },
      img: '/images/wess/educacion-para-la-sostenibilidad.webp',
    },
  ];

  const donors = [
    {
      parts: {
        es: [
          { text: 'Selva Negra', bold: true },
          { text: ' por la donación de ' },
          { text: '7 mil 400 árboles', bold: true },
        ],
        en: [
          { text: 'Selva Negra', bold: true },
          { text: ' for donating ' },
          { text: '7,400 trees', bold: true },
        ],
      },
    },
    {
      parts: {
        es: [
          { text: 'Element Fleet Management', bold: true },
          { text: ' por la adopción de ' },
          { text: '204 árboles', bold: true },
        ],
        en: [
          { text: 'Element Fleet Management', bold: true },
          { text: ' for adopting ' },
          { text: '204 trees', bold: true },
        ],
      },
    },
    {
      parts: {
        es: [
          { text: 'Desarrollos Edén Maya', bold: true },
          { text: ' por la adopción de ' },
          { text: '30 árboles', bold: true },
        ],
        en: [
          { text: 'Desarrollos Edén Maya', bold: true },
          { text: ' for adopting ' },
          { text: '30 trees', bold: true },
        ],
      },
    },
    {
      parts: {
        es: [
          { text: 'Voluntarios Modelo', bold: true },
          { text: ' por asistirnos con herramientas durante la reforestación.' },
        ],
        en: [
          { text: 'Voluntarios Modelo', bold: true },
          { text: ' for supporting us with tools during reforestation.' },
        ],
      },
    },
  ];

  const handleHeroCardClick = (tabId) => {
    setActiveTab(tabId);
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentReto = retosData[activeRetoTab];
  const currentMeta = metasData[activeMetaTab];
  const filteredReforestaciones =
    reforestacionFilter === 'todas'
      ? reforestacionesItems
      : reforestacionesItems.filter((item) => item.year === reforestacionFilter);

  return (
    <div className="w-full min-h-screen bg-[#f5efe3] text-[#2d2618] font-sans flex flex-col justify-between selection:bg-[#4a5a22] selection:text-[#f5efe3]">
      <div>
        {/* ══════════════════════════════════════════════════════════════════
            HERO EDITORIAL — ACALOTE ENTRE CHINAMPAS
            ══════════════════════════════════════════════════════════════════ */}
        <section className="relative w-full flex flex-col justify-center items-center pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 px-4 sm:px-8 overflow-hidden bg-[#f5efe3] border-b border-[#e0d4ba] select-none">
          {/* Liana botánica superior izquierda */}
          <motion.div
            initial={{ opacity: 0, x: -70, y: -50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.2, ease: EASE_LUX }}
            className="absolute -top-[6%] -left-[8%] sm:-top-[8%] sm:-left-[5%] w-[min(60vw,640px)] pointer-events-none z-0 opacity-85"
          >
            <motion.img
              animate={{ y: [0, -10, 0], rotate: [-12, -9, -12] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              src="/imagenes/Liana.png"
              alt=""
              className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(45,38,24,0.14)]"
              draggable={false}
            />
          </motion.div>

          {/* Liana botánica inferior derecha */}
          <motion.div
            initial={{ opacity: 0, x: 80, y: 60 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1.2, delay: 0.15, ease: EASE_LUX }}
            className="absolute -bottom-[10%] -right-[8%] sm:-bottom-[12%] sm:-right-[5%] w-[min(64vw,720px)] pointer-events-none z-0 opacity-85"
          >
            <motion.img
              animate={{ y: [0, 10, 0], rotate: [178, 181, 178] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              src="/imagenes/Liana.png"
              alt=""
              style={{ transform: 'scaleX(-1) rotate(180deg)' }}
              className="w-full h-auto object-contain drop-shadow-[0_20px_40px_rgba(45,38,24,0.14)]"
              draggable={false}
            />
          </motion.div>

          {/* Atmósfera sutil del humedal */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img
              src="/images/segunda-revision/pex_080815_030.jpg"
              alt=""
              className="w-full h-full object-cover opacity-[0.07] mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#f5efe3]/92 via-[#f5efe3]/75 to-[#f5efe3]" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-10 sm:gap-12">
            {/* Cabecera Editorial 2 Columnas: Narrativa izquierda + Logotipo Acalote protagónico derecha */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EASE_LUX }}
                  className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.24em] text-[#4a5a22] mb-4"
                >
                  <span className="w-6 h-[1.5px] bg-[#4a5a22]" />
                  <span>{t({ es: 'Proyecto Emblemático CGA · Restauración & Agroforestería', en: 'CGA Flagship Project · Restoration & Agroforestry' })}</span>
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EASE_LUX }}
                  className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[76px] leading-[1.02] mb-5 tracking-tight text-[#2d2618] font-light"
                >
                  Acalote{' '}
                  <span className="italic text-[#4a5a22] font-normal block">
                    {t({ es: 'entre chinampas', en: 'among chinampas' })}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: EASE_LUX }}
                  className="max-w-xl text-sm sm:text-base text-[#5c523e] font-sans font-light leading-relaxed mb-7 text-balance"
                >
                  {t({
                    es: 'Iniciativa territorial que articula sistemas agroforestales regenerativos, conservación de humedales, restauración de suelos y participación comunitaria para fortalecer la soberanía alimentaria y la biodiversidad.',
                    en: 'Territorial initiative articulating regenerative agroforestry systems, wetland conservation, soil restoration and community participation to strengthen food sovereignty and biodiversity.',
                  })}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.28, duration: 0.6 }}
                  className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#7a6e58] font-sans font-semibold"
                >
                  <span className="w-8 h-[1px] bg-[#4a5a22]/60" />
                  <span>{t({ es: 'Explorar capítulo', en: 'Explore chapter' })}</span>
                </motion.div>
              </div>

              {/* Logotipo oficial Acalote con gran presencia */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: EASE_LUX }}
                className="lg:col-span-5 flex items-center justify-center relative"
              >
                <div
                  aria-hidden
                  className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-[radial-gradient(circle,rgba(74,90,34,0.10)_0%,rgba(74,90,34,0.03)_48%,transparent_72%)] pointer-events-none"
                />
                <img
                  src="/images/acalote/logo-acalote.png"
                  alt="Acalote — Entre Chinampas"
                  className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px] object-contain mix-blend-multiply drop-shadow-[0_18px_36px_rgba(45,38,24,0.10)]"
                  draggable={false}
                />
              </motion.div>
            </div>

            {/* 3 TARJETAS FOTOGRÁFICAS EDITORIALES (estilo revista, limpias y proporcionadas) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: EASE_LUX }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 w-full"
            >
              {heroCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleHeroCardClick(card.id)}
                  className="group relative h-[220px] sm:h-[240px] rounded-3xl overflow-hidden border border-[#d8ceb6] bg-[#1e1a12] shadow-[0_14px_36px_-16px_rgba(45,38,24,0.28)] hover:shadow-[0_24px_48px_-14px_rgba(45,38,24,0.42)] hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between p-5 sm:p-6 text-left cursor-pointer"
                >
                  <img
                    src={card.img}
                    alt={t(card.title)}
                    style={{ objectPosition: card.pos }}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(16,13,8,0.45) 0%, rgba(16,13,8,0.18) 42%, rgba(16,13,8,0.88) 100%)',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e5eec2] drop-shadow-xs">
                      {t(card.tag)}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#f5efe3] text-white group-hover:text-[#2d2618] backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="relative z-10 space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-2xl sm:text-3xl text-white font-normal tabular-nums leading-none drop-shadow-sm">
                        {card.metric}
                      </span>
                      <span className="text-[11px] text-[#e8e1d3]/85 font-light">
                        {t(card.metricLabel)}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl text-[#f5efe3] font-light leading-snug group-hover:text-[#e5eec2] transition-colors">
                      {t(card.title)}
                    </h3>
                  </div>
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            MENÚ DE 6 PESTAÑAS (Siembra | Beneficios | Retos | Metas | Reforestaciones | AuA 2025)
            ══════════════════════════════════════════════════════════════════ */}
        <section ref={contentRef} className="pt-8 pb-4 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto w-full scroll-mt-24">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 p-1.5 rounded-2xl bg-[#eae4d2]/90 border border-[#d8ceb6] shadow-xs">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative w-full py-3 px-2.5 rounded-xl text-xs sm:text-[13px] font-sans font-medium text-center transition-colors leading-snug flex items-center justify-center gap-1 cursor-pointer ${
                    isActive
                      ? 'text-[#f5efe3] font-semibold'
                      : 'text-[#5c523e] hover:text-[#2d2618]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="acalote-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#4a5a22] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{t(tab.label)}</span>
                  {tab.hasDropdown && (
                    <ChevronDown
                      className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                        isActive ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            CONTENIDO DINÁMICO POR PESTAÑA
            ══════════════════════════════════════════════════════════════════ */}
        <main className="py-8 sm:py-12 px-4 sm:px-6 md:px-10 max-w-6xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {/* ─── 01. SIEMBRA ─── */}
            {activeTab === 'siembra' && (
              <motion.section
                key="siembra"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE_LUX }}
                className="space-y-10 sm:space-y-12"
              >
                {/* Bloque Editorial Superior */}
                <div className="rounded-3xl bg-[#faf6ed] border border-[#d8ceb6] p-6 sm:p-10 lg:p-12 shadow-[0_12px_36px_-18px_rgba(45,38,24,0.12)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-6 space-y-5">
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] font-semibold text-[#4a5a22]">
                          <span className="w-5 h-[1.5px] bg-[#4a5a22]" />
                          {t({ es: 'Sistemas agroforestales regenerativos', en: 'Regenerative agroforestry systems' })}
                        </span>
                        <h2 className="font-serif text-4xl sm:text-5xl text-[#2d2618] font-light tracking-tight uppercase">
                          {t({ es: 'SIEMBRA', en: 'PLANTING' })}
                        </h2>
                      </div>

                      <p className="font-serif text-lg sm:text-xl text-[#2d2618] font-light leading-snug border-l-2 border-[#4a5a22] pl-4">
                        {t({
                          es: 'Para fortalecer la soberanía alimentaria, hemos formado alianzas con restaurantes, implementando sistemas agroforestales regenerativos para producir alimentos.',
                          en: 'To strengthen food sovereignty, we have built alliances with restaurants, implementing regenerative agroforestry systems to produce food.',
                        })}
                      </p>

                      <div className="space-y-3 text-sm text-[#5c523e] font-light leading-relaxed">
                        <p>
                          {t({
                            es: 'Estos sistemas combinan cultivos agrícolas con árboles forestales, lo que no solo restaura los suelos, sino que también mejora la sostenibilidad del proyecto.',
                            en: 'These systems combine agricultural crops with forest trees, not only restoring soils but also enhancing the long-term sustainability of the project.',
                          })}
                        </p>
                        <p>
                          {t({
                            es: 'La integración de cultivos con árboles forestales aporta múltiples beneficios, como mantener la estructura del suelo, prevenir la erosión y mejorar su fertilidad, contribuyendo así a una agricultura más sostenible y resiliente.',
                            en: 'Integrating crops with forest trees delivers multiple benefits, such as maintaining soil structure, preventing erosion and improving fertility, contributing to more sustainable and resilient agriculture.',
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="relative rounded-2xl overflow-hidden border border-[#d8ceb6] shadow-lg aspect-[16/11] bg-[#221c12]">
                        <img
                          src="/images/wess/milpa-chinampera.webp"
                          alt={t({ es: 'Siembra y cosecha agroforestal', en: 'Agroforestry planting and harvest' })}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#f5efe3]">
                          <span className="text-[11px] uppercase tracking-[0.18em] font-semibold">
                            {t({ es: 'Milpa Chinampera & Agroforestería', en: 'Chinampa Milpa & Agroforestry' })}
                          </span>
                          <span className="text-[11px] font-light text-[#e5eec2]">
                            {t({ es: 'Cosecha nativa', en: 'Native harvest' })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Franja Editorial RESULTADOS 2024 (sin saltos de línea ni desalineación) */}
                <div className="rounded-3xl bg-[#1e2916] text-[#f5efe3] p-6 sm:p-9 lg:p-10 shadow-xl space-y-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
                    <div className="flex items-center gap-3">
                      <span className="inline-block px-5 py-1.5 rounded-full bg-[#4a5a22] text-[#f5efe3] text-[11px] font-semibold uppercase tracking-[0.2em]">
                        {t({ es: 'RESULTADOS 2024', en: '2024 RESULTS' })}
                      </span>
                      <span className="text-xs text-[#d8d2c2]/80 font-light hidden sm:inline">
                        {t({ es: 'Producción agroecológica documentada por especie', en: 'Documented agroecological harvest by crop' })}
                      </span>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5d68d] block">
                        {t({ es: 'Total cosechado', en: 'Total harvested' })}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl text-white font-light tabular-nums">
                        43,776 <span className="text-xs font-sans text-[#c5d68d]">kg</span>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
                    {siembraResults.map((res, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 flex flex-col justify-between gap-2 hover:bg-white/[0.1] transition-colors"
                      >
                        <div className="font-serif text-2xl xl:text-[26px] text-white font-normal tabular-nums leading-none whitespace-nowrap">
                          {res.val}{' '}
                          <span className="text-xs font-sans font-medium text-[#c5d68d]">
                            {res.unit}
                          </span>
                        </div>
                        <div className="text-xs text-[#e8e1d3]/85 font-light">
                          {t(res.label)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.section>
            )}

            {/* ─── 02. BENEFICIOS ─── */}
            {activeTab === 'beneficios' && (
              <motion.section
                key="beneficios"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE_LUX }}
                className="rounded-3xl bg-[#faf6ed] border border-[#d8ceb6] p-6 sm:p-10 lg:p-12 shadow-[0_12px_36px_-18px_rgba(45,38,24,0.12)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className="lg:col-span-5 space-y-6">
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] font-semibold text-[#4a5a22]">
                        <span className="w-5 h-[1.5px] bg-[#4a5a22]" />
                        {t({ es: 'Impacto ambiental positivo', en: 'Positive environmental impact' })}
                      </span>
                      <h2 className="font-serif text-4xl sm:text-5xl text-[#2d2618] font-light tracking-tight uppercase">
                        {t({ es: 'BENEFICIOS', en: 'BENEFITS' })}
                      </h2>
                      <div>
                        <span className="inline-block px-5 py-1.5 rounded-full bg-[#1e2b17] text-[#f5efe3] text-[11px] font-semibold uppercase tracking-[0.2em]">
                          {t({ es: 'ECOLÓGICOS', en: 'ECOLOGICAL' })}
                        </span>
                      </div>
                    </div>

                    <ul className="divide-y divide-[#e2d9c5] pt-1">
                      {beneficiosEcologicos.map((item, idx) => (
                        <li
                          key={idx}
                          className="py-3.5 flex items-center gap-3.5 text-sm sm:text-base text-[#2d2618] font-normal group"
                        >
                          <span className="w-7 h-7 rounded-full bg-[#4a5a22]/10 text-[#4a5a22] font-serif text-xs font-semibold flex items-center justify-center shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="font-light">{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="relative rounded-2xl overflow-hidden border border-[#d8ceb6] shadow-xl aspect-[16/11] bg-[#221c12]">
                      <img
                        src="/images/segunda-revision/pex_080815_030.jpg"
                        alt={t({ es: 'Beneficios ecológicos en humedales', en: 'Ecological benefits in wetlands' })}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-[#f5efe3]">
                        <div>
                          <span className="text-[10px] uppercase tracking-[0.22em] text-[#c5d68d] font-semibold block">
                            {t({ es: 'Servicios ecosistémicos', en: 'Ecosystem services' })}
                          </span>
                          <p className="font-serif text-lg sm:text-xl font-light">
                            {t({ es: 'Agua, suelo vivo y regulación climática', en: 'Water, living soil and climate regulation' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* ─── 03. RETOS (3 SUB-PESTAÑAS: AMBIENTALES | SOSTENIBILIDAD | CULTURALES) ─── */}
            {activeTab === 'retos' && (
              <motion.section
                key="retos"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE_LUX }}
                className="space-y-8"
              >
                {/* Banner fotográfico con 3 píldoras translúcidas */}
                <div className="relative rounded-3xl overflow-hidden border border-[#d8ceb6] shadow-xl min-h-[300px] sm:min-h-[360px] flex flex-col items-center justify-center p-6 sm:p-10 text-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentReto.image}
                      src={currentReto.image}
                      alt={t(currentReto.label)}
                      style={{ objectPosition: currentReto.pos }}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65 pointer-events-none" />

                  <div className="relative z-10 space-y-7 w-full max-w-4xl">
                    <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-light tracking-wide uppercase drop-shadow-md">
                      {t({ es: 'RETOS', en: 'CHALLENGES' })}
                    </h2>

                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                      {Object.entries(retosData).map(([key, item]) => {
                        const isSubActive = activeRetoTab === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setActiveRetoTab(key)}
                            className={`px-7 py-2.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer border ${
                              isSubActive
                                ? 'bg-white text-[#2d2618] border-white shadow-lg scale-[1.03]'
                                : 'bg-white/60 hover:bg-white/85 text-[#2d2618]/85 border-white/60 backdrop-blur-md'
                            }`}
                          >
                            {t(item.label)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Franja editorial de retos numerados */}
                <div className="rounded-3xl bg-[#faf6ed] border border-[#d8ceb6] p-6 sm:p-9 lg:p-10 shadow-xs">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeRetoTab}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3 }}
                      className={`grid grid-cols-1 sm:grid-cols-2 ${
                        currentReto.items.length >= 5
                          ? 'lg:grid-cols-5'
                          : currentReto.items.length === 4
                          ? 'lg:grid-cols-4'
                          : 'lg:grid-cols-3'
                      } gap-7 sm:gap-8`}
                    >
                      {currentReto.items.map((item) => (
                        <div key={item.num} className="space-y-3">
                          <div className="w-8 h-[2px] bg-[#4a5a22]" />
                          <div className="font-serif text-3xl sm:text-4xl font-light text-[#4a5a22] tabular-nums leading-none">
                            {item.num}
                          </div>
                          <p className="text-sm text-[#4a4232] font-light leading-relaxed">
                            {t(item.text)}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.section>
            )}

            {/* ─── 04. METAS (5 SUB-PESTAÑAS) ─── */}
            {activeTab === 'metas' && (
              <motion.section
                key="metas"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE_LUX }}
                className="space-y-8"
              >
                {/* Banner fotográfico con 5 píldoras translúcidas */}
                <div className="relative rounded-3xl overflow-hidden border border-[#d8ceb6] shadow-xl min-h-[320px] sm:min-h-[380px] flex flex-col items-center justify-center p-6 sm:p-10 text-center">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentMeta.image}
                      src={currentMeta.image}
                      alt={t(currentMeta.label)}
                      style={{ objectPosition: currentMeta.pos }}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/65 pointer-events-none" />

                  <div className="relative z-10 space-y-7 w-full max-w-6xl">
                    <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-light tracking-wide uppercase drop-shadow-md">
                      {t({ es: 'METAS', en: 'GOALS' })}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3">
                      {Object.entries(metasData).map(([key, item]) => {
                        const isSubActive = activeMetaTab === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setActiveMetaTab(key)}
                            className={`px-4 py-3 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] leading-tight transition-all duration-300 cursor-pointer border flex items-center justify-center text-center ${
                              isSubActive
                                ? 'bg-white text-[#2d2618] border-white shadow-lg scale-[1.02]'
                                : 'bg-white/60 hover:bg-white/85 text-[#2d2618]/85 border-white/60 backdrop-blur-md'
                            }`}
                          >
                            {t(item.label)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Franja editorial de metas numeradas */}
                <div className="rounded-3xl bg-[#faf6ed] border border-[#d8ceb6] p-6 sm:p-9 lg:p-10 shadow-xs">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMetaTab}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3 }}
                      className={`grid grid-cols-1 ${
                        currentMeta.items.length === 1
                          ? 'max-w-2xl mx-auto'
                          : currentMeta.items.length === 2
                          ? 'md:grid-cols-2 max-w-4xl mx-auto'
                          : 'md:grid-cols-3'
                      } gap-8 sm:gap-10`}
                    >
                      {currentMeta.items.map((item) => {
                        const parts = t(item.parts);
                        return (
                          <div key={item.num} className="space-y-3">
                            <div className="w-8 h-[2px] bg-[#4a5a22]" />
                            <div className="font-serif text-3xl sm:text-4xl font-light text-[#4a5a22] tabular-nums leading-none">
                              {item.num}
                            </div>
                            <p className="text-sm sm:text-base text-[#4a4232] font-light leading-relaxed">
                              {Array.isArray(parts)
                                ? parts.map((p, idx) =>
                                    p.bold ? (
                                      <strong key={idx} className="font-semibold text-[#2d2618]">
                                        {p.text}
                                      </strong>
                                    ) : (
                                      <span key={idx}>{p.text}</span>
                                    )
                                  )
                                : parts}
                            </p>
                          </div>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.section>
            )}

            {/* ─── 05. REFORESTACIONES ─── */}
            {activeTab === 'reforestaciones' && (
              <motion.section
                key="reforestaciones"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE_LUX }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#d8ceb6] pb-6">
                  <div className="space-y-2 max-w-2xl">
                    <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] font-semibold text-[#4a5a22]">
                      <span className="w-5 h-[1.5px] bg-[#4a5a22]" />
                      {t({ es: 'Brigadas y jornadas en campo', en: 'Field brigades & planting drives' })}
                    </span>
                    <h2 className="font-serif text-4xl sm:text-5xl text-[#2d2618] font-light tracking-tight uppercase">
                      {t({ es: 'REFORESTACIONES', en: 'REFORESTATIONS' })}
                    </h2>
                    <p className="text-sm sm:text-base text-[#5c523e] font-light leading-relaxed">
                      {t({
                        es: 'Jornadas territoriales de plantación, recuperación de cobertura vegetal y cuidado post-plantación en coordinación con comunidades y voluntariado.',
                        en: 'Territorial planting drives, vegetation cover recovery and post-planting care in coordination with local communities and volunteers.',
                      })}
                    </p>
                  </div>

                  {/* Filtro de jornadas */}
                  <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#eae4d2] border border-[#d8ceb6] self-start md:self-auto">
                    {[
                      { id: 'todas', label: { es: 'Todas', en: 'All' } },
                      { id: '2025', label: { es: 'Jornadas 2025', en: '2025 Drives' } },
                      { id: '2024', label: { es: 'Jornadas 2024', en: '2024 Drives' } },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setReforestacionFilter(f.id)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          reforestacionFilter === f.id
                            ? 'bg-[#4a5a22] text-[#f5efe3] shadow-xs'
                            : 'text-[#5c523e] hover:text-[#2d2618]'
                        }`}
                      >
                        {t(f.label)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
                  {filteredReforestaciones.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-3xl bg-[#faf6ed] border border-[#d8ceb6] overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative h-56 overflow-hidden bg-[#221c12]">
                          <img
                            src={item.img}
                            alt={t(item.title)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-[#1e2b17]/90 text-[#f5efe3] text-[11px] font-semibold tracking-wider backdrop-blur-sm">
                            {item.trees} {t({ es: 'árboles', en: 'trees' })}
                          </div>
                        </div>
                        <div className="p-6 space-y-3">
                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#7a6e58] font-medium">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#4a5a22]" />
                              {t(item.date)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-[#4a5a22]" />
                              {t(item.location)}
                            </span>
                          </div>
                          <h3 className="font-serif text-xl sm:text-2xl text-[#2d2618] font-normal leading-snug">
                            {t(item.title)}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#5c523e] font-light leading-relaxed">
                            {t(item.desc)}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.section>
            )}

            {/* ─── 06. AuA 2025 (AGRADECIMIENTO A DONADORES) ─── */}
            {activeTab === 'aua2025' && (
              <motion.section
                key="aua2025"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE_LUX }}
                className="space-y-10"
              >
                <div className="rounded-3xl bg-[#faf6ed] border border-[#d8ceb6] p-6 sm:p-10 lg:p-12 shadow-[0_12px_36px_-18px_rgba(45,38,24,0.12)] space-y-8 text-center">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4a5a22]/10 border border-[#4a5a22]/25 text-[#3a4a18] text-xs font-semibold uppercase tracking-[0.2em]">
                      <HeartHandshake className="w-4 h-4" />
                      <span>AuA 2025</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2b5848] font-normal leading-[1.14] max-w-2xl mx-auto">
                      {t({
                        es: '¡Gracias a todos y cada uno de nuestros donadores!',
                        en: 'Thank you to each and every one of our donors!',
                      })}
                    </h2>
                  </div>

                  {/* Cuadrícula limpia de reconocimiento a donadores */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto text-left">
                    {donors.map((d, idx) => {
                      const parts = t(d.parts);
                      return (
                        <div
                          key={idx}
                          className="p-5 rounded-2xl bg-[#f5efe3] border border-[#d8ceb6]/90 flex items-start gap-3.5"
                        >
                          <span className="w-7 h-7 rounded-full bg-[#2b5848]/12 text-[#2b5848] font-serif text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                            0{idx + 1}
                          </span>
                          <p className="text-sm sm:text-[15px] text-[#2b5848] leading-relaxed font-light">
                            {Array.isArray(parts)
                              ? parts.map((p, i) =>
                                  p.bold ? (
                                    <strong key={i} className="font-semibold">
                                      {p.text}
                                    </strong>
                                  ) : (
                                    <span key={i}>{p.text}</span>
                                  )
                                )
                              : parts}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Fotografía panorámica comunitaria de reforestación */}
                  <div className="relative rounded-2xl overflow-hidden border border-[#d8ceb6] shadow-lg aspect-[16/9] bg-[#221c12]">
                    <img
                      src="/images/wess/identidad-comunidad-territorio.webp"
                      alt={t({ es: 'Voluntariado y donadores en jornada de reforestación', en: 'Volunteers and donors during reforestation drive' })}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: 'center 35%' }}
                    />
                  </div>

                  {/* CTA de participación */}
                  <div className="pt-2">
                    <Link
                      to="/contacto"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#4a5a22] hover:bg-[#384519] text-[#f5efe3] text-xs font-semibold uppercase tracking-[0.16em] transition-all shadow-md"
                    >
                      <span>{t({ es: 'Sumarme como donador o voluntario', en: 'Join as a donor or volunteer' })}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>

      <FooterNav />
    </div>
  );
}
