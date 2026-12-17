import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import FooterNav from '../components/FooterNav.jsx';
import { useI18n } from '../i18n/index.jsx';
import {
  MapPin,
  Calendar,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

const EASE_LUX = [0.16, 1, 0.3, 1];

export default function Training() {
  const { t, lang } = useI18n();
  const [activeTab, setActiveTab] = useState('siembra');
  const [activeRetoTab, setActiveRetoTab] = useState('ambientales');
  const [activeMetaTab, setActiveMetaTab] = useState('reforestacion');
  const [reforestacionFilter, setReforestacionFilter] = useState('todas');
  const contentRef = useRef(null);

  const tabs = [
    { id: 'siembra', num: '01', label: { es: 'Siembra', en: 'Planting' } },
    { id: 'beneficios', num: '02', label: { es: 'Beneficios', en: 'Benefits' } },
    { id: 'retos', num: '03', label: { es: 'Retos', en: 'Challenges' } },
    { id: 'metas', num: '04', label: { es: 'Metas', en: 'Goals' } },
    { id: 'reforestaciones', num: '05', label: { es: 'Reforestaciones', en: 'Reforestations' } },
    { id: 'aua2025', num: '06', label: { es: 'AuA 2025', en: 'AuA 2025' } },
  ];

  const heroCards = [
    {
      id: 'siembra',
      tag: { es: 'Siembra y cosecha', en: 'Planting and harvest' },
      title: { es: 'Agroforestería regenerativa', en: 'Regenerative agroforestry' },
      metric: '+43,776 kg',
      metricLabel: { es: 'cosecha documentada', en: 'documented harvest' },
      img: '/images/acalote/acalote-siembra-chinampa.webp',
      pos: 'center 45%',
    },
    {
      id: 'beneficios',
      tag: { es: 'Humedales', en: 'Wetlands' },
      title: { es: 'Humedales y salud del suelo', en: 'Wetlands & soil health' },
      metric: '216.41 ha',
      metricLabel: { es: 'meta de restauración 2030', en: '2030 restoration target' },
      img: '/images/acalote/acalote-humedal-canoa.webp',
      pos: 'center 30%',
    },
    {
      id: 'aua2025',
      tag: { es: 'Comunidad', en: 'Community' },
      title: { es: 'Reforestación y donadores', en: 'Reforestation & donors' },
      metric: '157,411',
      metricLabel: { es: 'árboles proyectados', en: 'projected trees' },
      img: '/images/acalote/acalote-comunidad-circulo.webp',
      pos: 'center 40%',
    },
  ];

  const siembraResults = [
    { val: '13,000', kg: 13000, unit: 'kg', label: { es: 'Maíz blanco', en: 'White corn' } },
    { val: '12,000', kg: 12000, unit: 'kg', label: { es: 'Maíz belatovo', en: 'Belatovo corn' } },
    { val: '8,000', kg: 8000, unit: 'kg', label: { es: 'Maíz negro', en: 'Black corn' } },
    { val: '8,000', kg: 8000, unit: 'kg', label: { es: 'Maíz amarillo', en: 'Yellow corn' } },
    { val: '1,776', kg: 1776, unit: 'kg', label: { es: 'Frijol', en: 'Beans' } },
    { val: '1,000', kg: 1000, unit: 'kg', label: { es: 'Garbanzo', en: 'Chickpea' } },
  ];

  const beneficiosEcologicos = [
    {
      title: { es: 'Mejora de la biodiversidad', en: 'Biodiversity enhancement' },
      detail: { es: 'Hábitats nativos para polinizadores y fauna lacustre.', en: 'Native habitats for pollinators and wetland wildlife.' },
    },
    {
      title: { es: 'Salud del suelo', en: 'Soil health' },
      detail: { es: 'Recuperación de materia orgánica y estructura fértil.', en: 'Recovery of organic matter and fertile structure.' },
    },
    {
      title: { es: 'Cultivo de agua', en: 'Water harvesting' },
      detail: { es: 'Mayor infiltración y retención hídrica en temporada seca.', en: 'Greater infiltration and water retention during dry seasons.' },
    },
    {
      title: { es: 'Mitigación de cambio climático', en: 'Climate change mitigation' },
      detail: { es: 'Captura de carbono mediante cobertura arbórea nativa.', en: 'Carbon capture through native tree canopy.' },
    },
    {
      title: { es: 'Mejora de la calidad del aire', en: 'Air quality improvement' },
      detail: { es: 'Filtración natural de partículas y corredores verdes.', en: 'Natural particulate filtration and green corridors.' },
    },
    {
      title: { es: 'Regulación del clima local', en: 'Local climate regulation' },
      detail: { es: 'Amortiguación térmica en parcelas y zonas aledañas.', en: 'Thermal buffering across plots and surrounding areas.' },
    },
  ];

  const retosData = {
    ambientales: {
      label: { es: 'Ambientales', en: 'Environmental' },
      image: '/images/acalote/acalote-retos-ambientales.webp',
      pos: 'center 45%',
      items: [
        { num: '1.1', text: { es: 'Restaurar suelos erosionados en el Valle de Ocotlán.', en: 'Restore eroded soils in the Ocotlán Valley.' } },
        { num: '1.2', text: { es: 'Mantener las reforestaciones a largo plazo.', en: 'Maintain reforestations over the long term.' } },
        { num: '1.3', text: { es: 'Escasez de agua y alteración del ciclo hidrológico en épocas de sequía.', en: 'Water scarcity and disruption of the hydrological cycle during droughts.' } },
        { num: '1.4', text: { es: 'Combatir incendios forestales de manera oportuna.', en: 'Combat wildfires in a timely manner.' } },
        { num: '1.5', text: { es: 'Asegurar la supervivencia de plantaciones y controlar plagas y enfermedades.', en: 'Ensure plantation survival and control pests and diseases.' } },
      ],
    },
    sostenibilidad: {
      label: { es: 'Sostenibilidad', en: 'Sustainability' },
      image: '/images/acalote/acalote-retos-sostenibilidad.webp',
      pos: 'center 45%',
      items: [
        { num: '1.1', text: { es: 'Producir suficiente planta en el vivero para cumplir con las metas.', en: 'Produce enough seedlings in the nursery to meet targets.' } },
        { num: '1.2', text: { es: 'Mejorar la infraestructura del vivero y aumentar la capacidad de producción.', en: 'Improve nursery infrastructure and increase production capacity.' } },
        { num: '1.3', text: { es: 'Invertir tiempo, mano de obra y recursos para garantizar la supervivencia de las plantas.', en: 'Invest time, labor and resources to ensure plant survival.' } },
        { num: '1.4', text: { es: 'Certificar microbosques para vender bonos de carbono.', en: 'Certify microforests to issue carbon credits.' } },
      ],
    },
    culturales: {
      label: { es: 'Culturales', en: 'Cultural' },
      image: '/images/acalote/acalote-retos-culturales.webp',
      pos: 'center 40%',
      items: [
        { num: '1.1', text: { es: 'Capacitar a personas locales y voluntarios en técnicas adecuadas de reforestación.', en: 'Train local people and volunteers in proper reforestation techniques.' } },
        { num: '1.2', text: { es: 'Fomentar la concientización y dignificación del campo.', en: 'Foster awareness and dignification of rural agricultural work.' } },
        { num: '1.3', text: { es: 'Superar la resistencia al cambio debido a la percepción de resultados lentos y beneficios no inmediatos.', en: 'Overcome resistance to change due to the perception of slow results and non-immediate benefits.' } },
      ],
    },
  };

  const metasData = {
    reforestacion: {
      label: { es: 'Reforestación y ecosistemas', en: 'Reforestation & ecosystems' },
      image: '/images/acalote/acalote-metas-reforestacion.webp',
      pos: 'center 50%',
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
      label: { es: 'Conservación del copal', en: 'Copal conservation' },
      image: '/images/acalote/acalote-metas-vivero.webp',
      pos: 'center 45%',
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
      label: { es: 'Prevención de incendios', en: 'Fire prevention' },
      image: '/images/acalote/acalote-metas-prevencion.webp',
      pos: 'center 45%',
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
      label: { es: 'Control de erosión', en: 'Erosion control' },
      image: '/images/acalote/acalote-metas-erosion.webp',
      pos: 'center 42%',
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
      label: { es: 'Evaluaciones y certificaciones', en: 'Assessments & certifications' },
      image: '/images/acalote/acalote-metas-monitoreo.webp',
      pos: 'center 42%',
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
      img: '/images/acalote/acalote-metas-reforestacion.webp',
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
      img: '/images/acalote/acalote-corredor-polinizadores.webp',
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
      img: '/images/acalote/acalote-taller-plantacion.webp',
    },
  ];

  const donors = [
    {
      badge: { es: '7,400 árboles', en: '7,400 trees' },
      name: 'Selva Negra',
      parts: {
        es: [
          { text: 'Por la donación de ' },
          { text: '7 mil 400 árboles', bold: true },
          { text: ' destinados a jornadas de restauración.' },
        ],
        en: [
          { text: 'For donating ' },
          { text: '7,400 trees', bold: true },
          { text: ' dedicated to restoration drives.' },
        ],
      },
    },
    {
      badge: { es: '204 árboles', en: '204 trees' },
      name: 'Element Fleet Management',
      parts: {
        es: [
          { text: 'Por la adopción de ' },
          { text: '204 árboles', bold: true },
          { text: ' dentro de la campaña AuA 2025.' },
        ],
        en: [
          { text: 'For adopting ' },
          { text: '204 trees', bold: true },
          { text: ' as part of the AuA 2025 campaign.' },
        ],
      },
    },
    {
      badge: { es: '30 árboles', en: '30 trees' },
      name: 'Desarrollos Edén Maya',
      parts: {
        es: [
          { text: 'Por la adopción de ' },
          { text: '30 árboles', bold: true },
          { text: ' para la recuperación de cobertura vegetal.' },
        ],
        en: [
          { text: 'For adopting ' },
          { text: '30 trees', bold: true },
          { text: ' toward vegetation cover recovery.' },
        ],
      },
    },
    {
      badge: { es: 'Herramientas', en: 'Field tools' },
      name: 'Voluntarios Modelo',
      parts: {
        es: [
          { text: 'Por asistirnos con ' },
          { text: 'herramientas y apoyo en campo', bold: true },
          { text: ' durante la reforestación.' },
        ],
        en: [
          { text: 'For supporting us with ' },
          { text: 'tools and field assistance', bold: true },
          { text: ' during reforestation.' },
        ],
      },
    },
  ];

  const handleSelectSection = (tabId) => {
    setActiveTab(tabId);
    if (contentRef.current) {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentReto = retosData[activeRetoTab];
  const currentMeta = metasData[activeMetaTab];
  const maxCropKg = Math.max(...siembraResults.map((r) => r.kg));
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
        <section className="relative w-full overflow-hidden border-b border-[#d8ceb6] bg-[#f5efe3] px-4 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-20">
          {/* Ambient botanical atmosphere */}
          <div
            aria-hidden="true"
            className="orb orb-moss orb-drift -right-24 top-10 h-[380px] w-[380px] opacity-35"
          />
          <div
            aria-hidden="true"
            className="orb orb-bone -left-24 bottom-0 h-[320px] w-[320px] opacity-60"
          />

          {/* Gráficos circulares / burbujas verdes y cafés sutiles de fondo */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {/* Burbuja grande verde bosque superior derecha */}
            <motion.div
              animate={{ y: [0, -14, 0], scale: [1, 1.03, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-12 -top-10 h-60 w-60 rounded-full border border-[#4a6b22]/18 bg-[radial-gradient(circle_at_30%_30%,rgba(106,143,52,0.18),rgba(74,90,34,0.09))] shadow-[inset_0_4px_20px_rgba(255,255,255,0.35)] sm:h-72 sm:w-72"
            />
            {/* Burbuja mediana café tierra izquierda superior */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -left-10 top-10 h-40 w-40 rounded-full border border-[#7c6345]/16 bg-[radial-gradient(circle_at_30%_30%,rgba(156,126,89,0.16),rgba(124,99,69,0.08))] shadow-[inset_0_2px_14px_rgba(255,255,255,0.25)] sm:h-52 sm:w-52"
            />
            {/* Burbuja verde hoja centro-arriba */}
            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="absolute left-[42%] top-6 h-24 w-24 rounded-full border border-[#557a29]/20 bg-[radial-gradient(circle_at_30%_30%,rgba(116,158,56,0.20),rgba(74,90,34,0.10))] shadow-[inset_0_2px_10px_rgba(255,255,255,0.3)]"
            />
            {/* Burbuja pequeña café centro-izquierda */}
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="absolute bottom-14 left-[28%] h-14 w-14 rounded-full border border-[#7c6345]/18 bg-[#8c6f4d]/12 shadow-[inset_0_2px_8px_rgba(255,255,255,0.25)]"
            />
            {/* Burbuja grande verde musgo inferior derecha (detrás del logo) */}
            <motion.div
              animate={{ y: [0, 14, 0], scale: [1, 0.97, 1] }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="absolute -bottom-16 right-[16%] h-56 w-56 rounded-full border border-[#4a6b22]/16 bg-[radial-gradient(circle_at_35%_30%,rgba(106,143,52,0.16),rgba(74,90,34,0.08))] shadow-[inset_0_4px_18px_rgba(255,255,255,0.3)] sm:h-64 sm:w-64"
            />
            {/* Burbuja pequeña verde derecha media */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="absolute right-[8%] top-[46%] h-12 w-12 rounded-full border border-[#557a29]/22 bg-[#6a8f34]/18 shadow-[inset_0_2px_8px_rgba(255,255,255,0.3)]"
            />
            {/* Burbuja diminuta verde de acento */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-20 left-[53%] h-8 w-8 rounded-full bg-[#557a29]/20"
            />
            {/* Burbuja mediana verde inferior izquierda */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-10 left-[4%] h-32 w-32 rounded-full border border-[#4a6b22]/18 bg-[radial-gradient(circle_at_30%_30%,rgba(106,143,52,0.16),rgba(74,90,34,0.08))]"
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left editorial column */}
              <div className="flex flex-col items-start pl-2 text-left sm:pl-6 lg:col-span-6 lg:pl-10">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.06, ease: EASE_LUX }}
                  className="mb-6 max-w-xl font-serif text-5xl font-light leading-[1.08] tracking-tight text-[#2d2618] text-balance sm:mb-7 sm:text-6xl lg:text-[4.5rem]"
                >
                  Acalote{' '}
                  <span className="block pb-1 font-normal italic leading-[1.12] text-[#4a5a22]">
                    {t({ es: 'entre chinampas', en: 'among chinampas' })}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: EASE_LUX }}
                  className="mb-8 max-w-[44ch] text-base font-light leading-relaxed text-[#5c523e] text-pretty sm:mb-10 sm:text-lg"
                >
                  {t({
                    es: 'Agroforestería regenerativa y trabajo comunitario para restaurar humedales, suelos y biodiversidad.',
                    en: 'Regenerative agroforestry and community-led work to restore wetlands, soils and biodiversity.',
                  })}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24, duration: 0.65, ease: EASE_LUX }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectSection('siembra')}
                    className="group inline-flex min-h-12 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#4a5a22] px-7 text-sm font-semibold text-[#f5efe3] shadow-[0_12px_28px_-12px_rgba(74,90,34,0.55)] transition-all duration-300 hover:bg-[#334215] active:scale-[0.98]"
                  >
                    <span>{t({ es: 'Explorar el proyecto', en: 'Explore project' })}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectSection('aua2025')}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#d8ceb6] bg-[#faf6ed] px-6 text-sm font-medium text-[#2d2618] transition-all duration-300 hover:border-[#4a5a22] hover:text-[#4a5a22] active:scale-[0.98]"
                  >
                    <span>{t({ es: 'Campaña AuA 2025', en: 'AuA 2025 Campaign' })}</span>
                  </button>
                </motion.div>
              </div>

              {/* Right visual column — pure Acalote logo */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.12, ease: EASE_LUX }}
                className="relative flex items-center justify-center lg:col-span-6"
              >
                <img
                  src="/images/acalote/logo-acalote.png"
                  alt="Acalote entre chinampas"
                  className="h-auto w-64 max-w-full object-contain drop-shadow-[0_24px_42px_rgba(45,38,24,0.12)] sm:w-80 lg:w-[400px] xl:w-[440px]"
                  draggable={false}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            PANORAMA EN CIFRAS — BENTO INTERACTIVO (3 PILARES)
            ══════════════════════════════════════════════════════════════════ */}
        <section
          aria-label={t({ es: 'Indicadores clave de Acalote', en: 'Acalote key indicators' })}
          className="bg-[#f5efe3] px-4 py-12 sm:px-8 sm:py-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: EASE_LUX }}
            className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-5 lg:grid-cols-12 lg:grid-rows-2"
          >
            {/* Pilar 01 — Tarjeta fotográfica protagonista (izquierda) */}
            {(() => {
              const lead = heroCards[0];
              return (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => handleSelectSection(lead.id)}
                  className="group relative flex min-h-[380px] cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-[#d8ceb6]/80 bg-[#1e2916] p-6 text-left text-[#f5efe3] shadow-[0_20px_50px_-28px_rgba(45,38,24,0.28)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(45,38,24,0.34)] active:scale-[0.99] sm:p-8 lg:col-span-7 lg:row-span-2 lg:min-h-[480px]"
                >
                  <img
                    src={lead.img}
                    alt={t(lead.title)}
                    style={{ objectPosition: lead.pos }}
                    className="absolute inset-0 h-full w-full object-cover saturate-[0.88] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(20,30,18,0.06) 0%, rgba(20,30,18,0.06) 38%, rgba(18,26,16,0.72) 72%, rgba(15,22,13,0.95) 100%)',
                    }}
                  />

                  <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-col">
                        <span className="font-serif text-4xl font-normal leading-none tabular-nums text-white sm:text-5xl">
                          {lead.metric}
                        </span>
                        <span className="mt-1.5 text-xs font-light tracking-wide text-[#d8e3b2]">
                          {t(lead.metricLabel)}
                        </span>
                      </div>
                      <h2 className="max-w-[24ch] font-serif text-2xl font-light leading-snug text-[#f5efe3] sm:text-[1.75rem]">
                        {t(lead.title)}
                      </h2>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#f5efe3]/12 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[#f5efe3] group-hover:text-[#2d2618]">
                      <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                  </div>
                </button>
              );
            })()}

            {/* Pilares 02 y 03 — Tarjetas editoriales limpias (foto sin texto encima + panel cálido) */}
            {heroCards.slice(1).map((card) => {
              const isSelected = activeTab === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectSection(card.id)}
                  className={`group relative grid cursor-pointer grid-cols-1 overflow-hidden rounded-3xl border bg-[#faf6ed] text-left transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_52px_-26px_rgba(45,38,24,0.22)] active:scale-[0.99] sm:grid-cols-12 lg:col-span-5 ${
                    isSelected
                      ? 'border-[#4a5a22]/60 shadow-[0_18px_42px_-24px_rgba(74,90,34,0.28)]'
                      : 'border-[#d8ceb6]/90 shadow-[0_14px_34px_-24px_rgba(45,38,24,0.14)]'
                  }`}
                >
                  {/* Fotografía limpia sin texto encima */}
                  <div className="relative h-44 w-full overflow-hidden bg-[#221c12] sm:col-span-5 sm:h-full">
                    <img
                      src={card.img}
                      alt={t(card.title)}
                      style={{ objectPosition: card.pos }}
                      className="h-full w-full object-cover saturate-[0.88] transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Contenido tipográfico limpio */}
                  <div className="flex flex-col justify-between gap-4 p-5 sm:col-span-7 sm:p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4a5a22]">
                        {isSelected && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#4a5a22]" />
                        )}
                        {t(card.tag)}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d8ceb6] bg-[#f5efe3] text-[#4a5a22] transition-all duration-300 group-hover:scale-105 group-hover:border-[#4a5a22] group-hover:bg-[#4a5a22] group-hover:text-[#f5efe3]">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="font-serif text-3xl font-normal leading-none tabular-nums text-[#2d2618]">
                        {card.metric}
                      </div>
                      <div className="text-xs font-light text-[#6b6048]">
                        {t(card.metricLabel)}
                      </div>
                    </div>

                    <h2 className="font-serif text-lg font-normal leading-snug text-[#2d2618] transition-colors group-hover:text-[#4a5a22] sm:text-xl">
                      {t(card.title)}
                    </h2>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            NAVEGACIÓN PEGAJOSA DE 6 CAPÍTULOS (INTEGRADA BAJO LA NAVBAR PRINCIPAL)
            ══════════════════════════════════════════════════════════════════ */}
        <div
          ref={contentRef}
          className="sticky top-0 z-30 -mt-6 scroll-mt-4 bg-gradient-to-b from-[#f5efe3] via-[#f5efe3]/95 to-transparent px-4 pb-4 pt-[78px] sm:px-8 md:pt-[88px]"
        >
          <nav
            aria-label={t({ es: 'Secciones de Acalote', en: 'Acalote sections' })}
            className="mx-auto flex w-full max-w-7xl justify-center"
          >
            <div className="country-tabs-scroll inline-flex max-w-full items-center gap-0.5 rounded-full border border-[#d8ceb6]/80 bg-[#faf6ed]/90 p-1 shadow-[0_10px_28px_-16px_rgba(45,38,24,0.2)] backdrop-blur-xl">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 sm:px-4 ${
                      isActive
                        ? 'text-[#4a5a22] font-semibold'
                        : 'text-[#6b6048] hover:bg-[#eae4d2]/60 hover:text-[#2d2618]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="acalote-active-tab"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-[#4a5a22]/25 bg-[#4a5a22]/10"
                      />
                    )}
                    <span
                      className={`relative z-10 font-serif text-[11px] tabular-nums ${
                        isActive ? 'text-[#4a5a22]' : 'text-[#8a7e68]'
                      }`}
                    >
                      {tab.num}
                    </span>
                    <span className="relative z-10 whitespace-nowrap">{t(tab.label)}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            CONTENIDO DINÁMICO POR CAPÍTULO
            ══════════════════════════════════════════════════════════════════ */}
        <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-8 sm:py-16">
          <AnimatePresence mode="wait">
            {/* ─── 01. SIEMBRA ─── */}
            {activeTab === 'siembra' && (
              <motion.section
                key="siembra"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE_LUX }}
                className="space-y-8 sm:space-y-10"
              >
                {/* Bloque Editorial Superior */}
                <div className="rounded-3xl border border-[#d8ceb6]/80 bg-[#faf6ed] p-6 shadow-[0_24px_60px_-32px_rgba(45,38,24,0.12)] sm:p-10 lg:p-14">
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="space-y-6 lg:col-span-6">
                      <div className="space-y-2">
                        <h2 className="font-serif text-4xl font-light tracking-[-0.03em] text-[#2d2618] sm:text-5xl">
                          {t({ es: 'Siembra', en: 'Planting' })}
                        </h2>
                        <p className="text-xs font-medium tracking-wide text-[#4a5a22]">
                          {t({
                            es: 'Sistemas agroforestales regenerativos',
                            en: 'Regenerative agroforestry systems',
                          })}
                        </p>
                      </div>

                      <blockquote className="border-l-2 border-[#4a5a22] pl-5 font-serif text-lg font-normal leading-snug text-[#2d2618] sm:text-xl">
                        {t({
                          es: 'Para fortalecer la soberanía alimentaria, hemos formado alianzas con restaurantes, implementando sistemas agroforestales regenerativos para producir alimentos.',
                          en: 'To strengthen food sovereignty, we have built alliances with restaurants, implementing regenerative agroforestry systems to produce food.',
                        })}
                      </blockquote>

                      <div className="max-w-[60ch] space-y-4 text-sm font-light leading-relaxed text-[#5c523e] sm:text-[15px]">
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
                      <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#d8ceb6] bg-[#221c12] shadow-[0_20px_48px_-24px_rgba(45,38,24,0.28)]">
                        <img
                          src="/images/acalote/acalote-siembra-equipo.webp"
                          alt={t({
                            es: 'Siembra y cosecha agroforestal',
                            en: 'Agroforestry planting and harvest',
                          })}
                          className="h-full w-full object-cover saturate-[0.88]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#192214]/75 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[#f5efe3]">
                          <span className="text-xs font-medium tracking-wide">
                            {t({
                              es: 'Milpa Chinampera y Agroforestería',
                              en: 'Chinampa Milpa & Agroforestry',
                            })}
                          </span>
                          <span className="rounded-full border border-white/25 bg-black/25 px-3 py-0.5 text-[11px] font-light text-[#f5efe3] backdrop-blur-sm">
                            {t({ es: 'Cosecha nativa', en: 'Native harvest' })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Franja Editorial RESULTADOS 2024 con barras proporcionales */}
                <div className="space-y-8 rounded-3xl border border-[#d8ceb6]/80 bg-[#faf6ed] p-6 text-[#2d2618] shadow-[0_24px_60px_-32px_rgba(45,38,24,0.12)] sm:p-10 lg:p-12">
                  <div className="flex flex-col justify-between gap-4 border-b border-[#d8ceb6] pb-6 sm:flex-row sm:items-end">
                    <div className="space-y-1">
                      <h3 className="font-serif text-2xl font-normal tracking-tight text-[#2d2618] sm:text-3xl">
                        {t({ es: 'Resultados 2024', en: '2024 Results' })}
                      </h3>
                      <p className="text-sm font-light text-[#5c523e]">
                        {t({
                          es: 'Producción agroecológica documentada por especie',
                          en: 'Documented agroecological harvest by crop',
                        })}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#4a5a22]">
                        {t({ es: 'Total cosechado', en: 'Total harvested' })}
                      </span>
                      <span className="font-serif text-3xl font-normal tabular-nums text-[#2d2618] sm:text-4xl">
                        43,776{' '}
                        <span className="font-sans text-sm font-medium text-[#4a5a22]">kg</span>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {siembraResults.map((res, idx) => {
                      const pct = Math.max(8, Math.round((res.kg / maxCropKg) * 100));
                      return (
                        <div
                          key={idx}
                          className="group flex flex-col justify-between gap-4 rounded-2xl border border-[#d8ceb6]/80 bg-[#f5efe3]/85 p-5 transition-colors duration-300 hover:border-[#4a5a22]/45 hover:bg-[#f5efe3]"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-sm font-medium text-[#2d2618]">
                              {t(res.label)}
                            </span>
                            <span className="whitespace-nowrap font-serif text-2xl font-normal leading-none tabular-nums text-[#2d2618]">
                              {res.val}{' '}
                              <span className="font-sans text-xs font-semibold text-[#4a5a22]">
                                {res.unit}
                              </span>
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#eae4d2]">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${pct}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.85, delay: idx * 0.06, ease: EASE_LUX }}
                              className="h-full rounded-full bg-[#4a5a22]"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.section>
            )}

            {/* ─── 02. BENEFICIOS ─── */}
            {activeTab === 'beneficios' && (
              <motion.section
                key="beneficios"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE_LUX }}
                className="rounded-3xl border border-[#d8ceb6]/80 bg-[#faf6ed] p-6 shadow-[0_24px_60px_-32px_rgba(45,38,24,0.12)] sm:p-10 lg:p-14"
              >
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="space-y-8 lg:col-span-6">
                    <div className="space-y-2">
                      <h2 className="font-serif text-4xl font-light tracking-[-0.03em] text-[#2d2618] sm:text-5xl">
                        {t({ es: 'Beneficios ecológicos', en: 'Ecological benefits' })}
                      </h2>
                      <p className="max-w-[48ch] text-sm font-light leading-relaxed text-[#5c523e] sm:text-base">
                        {t({
                          es: 'Seis servicios ecosistémicos que fortalecen la resiliencia del humedal y el bienestar de las comunidades locales.',
                          en: 'Six ecosystem services that strengthen wetland resilience and local community well-being.',
                        })}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {beneficiosEcologicos.map((item, idx) => (
                        <div
                          key={idx}
                          className="group flex flex-col gap-2 rounded-2xl border border-[#d8ceb6]/75 bg-[#f5efe3]/75 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4a5a22]/50 hover:bg-[#f5efe3]"
                        >
                          <span className="font-serif text-sm font-semibold tabular-nums text-[#4a5a22]">
                            0{idx + 1}
                          </span>
                          <h3 className="font-serif text-lg font-normal leading-snug text-[#2d2618]">
                            {t(item.title)}
                          </h3>
                          <p className="text-xs font-light leading-relaxed text-[#5c523e]">
                            {t(item.detail)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:sticky lg:top-36 lg:col-span-6">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#d8ceb6] bg-[#221c12] shadow-[0_24px_56px_-28px_rgba(45,38,24,0.28)] lg:aspect-[5/4]">
                      <img
                        src="/images/acalote/acalote-humedal-canal.webp"
                        alt={t({
                          es: 'Beneficios ecológicos en humedales',
                          en: 'Ecological benefits in wetlands',
                        })}
                        className="h-full w-full object-cover saturate-[0.88]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17251b]/85 via-[#17251b]/20 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#17251b]/60 p-5 text-[#f5efe3] backdrop-blur-md">
                        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d8e3b2]">
                          {t({ es: 'Servicios ecosistémicos', en: 'Ecosystem services' })}
                        </span>
                        <p className="font-serif text-xl font-light leading-snug text-white">
                          {t({
                            es: 'Agua, suelo vivo y regulación climática',
                            en: 'Water, living soil and climate regulation',
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {/* ─── 03. RETOS (3 SUB-PESTAÑAS) ─── */}
            {activeTab === 'retos' && (
              <motion.section
                key="retos"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE_LUX }}
                className="space-y-6 sm:space-y-8"
              >
                <div className="relative flex min-h-[300px] flex-col items-start justify-end overflow-hidden rounded-3xl border border-[#d8ceb6]/60 p-6 text-left shadow-[0_24px_60px_-28px_rgba(45,38,24,0.28)] sm:min-h-[360px] sm:p-10 lg:p-14">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentReto.image}
                      src={currentReto.image}
                      alt={t(currentReto.label)}
                      style={{ objectPosition: currentReto.pos }}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE_LUX }}
                      className="absolute inset-0 h-full w-full object-cover saturate-[0.84]"
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17251b]/92 via-[#17251b]/45 to-[#17251b]/10" />

                  <div className="relative z-10 w-full max-w-5xl space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <h2 className="font-serif text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
                        {t({ es: 'Retos', en: 'Challenges' })}
                      </h2>
                      <span className="rounded-full border border-white/25 bg-black/25 px-4 py-1.5 text-xs font-medium tabular-nums text-[#f5efe3] backdrop-blur-sm">
                        0{currentReto.items.length}{' '}
                        {t({ es: 'prioridades', en: 'priorities' })}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {Object.entries(retosData).map(([key, item]) => {
                        const isSubActive = activeRetoTab === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            aria-pressed={isSubActive}
                            onClick={() => setActiveRetoTab(key)}
                            className={`relative min-h-10 cursor-pointer rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                              isSubActive
                                ? 'text-[#2d2618]'
                                : 'border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm hover:bg-white/20'
                            }`}
                          >
                            {isSubActive && (
                              <motion.span
                                layoutId="acalote-reto-pill"
                                transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-[#f5efe3]"
                              />
                            )}
                            <span className="relative z-10">{t(item.label)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Cuadrícula editorial de retos numerados */}
                <div className="rounded-3xl border border-[#d8ceb6]/80 bg-[#faf6ed] p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeRetoTab}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EASE_LUX }}
                      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                        currentReto.items.length >= 5
                          ? 'lg:grid-cols-3'
                          : currentReto.items.length === 4
                          ? 'lg:grid-cols-2'
                          : 'lg:grid-cols-3'
                      }`}
                    >
                      {currentReto.items.map((item) => (
                        <div
                          key={item.num}
                          className="flex flex-col gap-3 rounded-2xl border border-[#d8ceb6]/75 bg-[#f5efe3]/70 p-6 transition-colors duration-300 hover:border-[#4a5a22]/45 hover:bg-[#f5efe3]"
                        >
                          <div className="flex items-center justify-between border-b border-[#d8ceb6]/70 pb-3">
                            <span className="font-serif text-3xl font-light leading-none tabular-nums text-[#4a5a22]">
                              {item.num}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#4a5a22]/60" />
                          </div>
                          <p className="text-sm font-light leading-relaxed text-[#4a4232] sm:text-[15px]">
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
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE_LUX }}
                className="space-y-6 sm:space-y-8"
              >
                <div className="relative flex min-h-[320px] flex-col items-start justify-end overflow-hidden rounded-3xl border border-[#d8ceb6]/60 p-6 text-left shadow-[0_24px_60px_-28px_rgba(45,38,24,0.28)] sm:min-h-[380px] sm:p-10 lg:p-14">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentMeta.image}
                      src={currentMeta.image}
                      alt={t(currentMeta.label)}
                      style={{ objectPosition: currentMeta.pos }}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE_LUX }}
                      className="absolute inset-0 h-full w-full object-cover saturate-[0.84]"
                    />
                  </AnimatePresence>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17251b]/92 via-[#17251b]/45 to-[#17251b]/10" />

                  <div className="relative z-10 w-full max-w-5xl space-y-6">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <h2 className="font-serif text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
                        {t({ es: 'Metas', en: 'Goals' })}
                      </h2>
                      <span className="rounded-full border border-white/25 bg-black/25 px-4 py-1.5 text-xs font-medium tabular-nums text-[#f5efe3] backdrop-blur-sm">
                        {t({ es: 'Horizonte 2026–2030', en: '2026–2030 Horizon' })}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {Object.entries(metasData).map(([key, item]) => {
                        const isSubActive = activeMetaTab === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            aria-pressed={isSubActive}
                            onClick={() => setActiveMetaTab(key)}
                            className={`relative min-h-10 cursor-pointer rounded-full px-4 py-2 text-left text-xs font-semibold tracking-wide transition-colors sm:px-5 ${
                              isSubActive
                                ? 'text-[#2d2618]'
                                : 'border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm hover:bg-white/20'
                            }`}
                          >
                            {isSubActive && (
                              <motion.span
                                layoutId="acalote-meta-pill"
                                transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                                className="absolute inset-0 rounded-full bg-[#f5efe3]"
                              />
                            )}
                            <span className="relative z-10">{t(item.label)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Cuadrícula editorial de metas numeradas */}
                <div className="rounded-3xl border border-[#d8ceb6]/80 bg-[#faf6ed] p-6 sm:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMetaTab}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EASE_LUX }}
                      className={`grid grid-cols-1 gap-6 ${
                        currentMeta.items.length === 1
                          ? 'mx-auto max-w-2xl'
                          : currentMeta.items.length === 2
                          ? 'md:grid-cols-2'
                          : 'md:grid-cols-3'
                      }`}
                    >
                      {currentMeta.items.map((item) => {
                        const parts = item.parts?.[lang] || item.parts?.es || [];
                        return (
                          <div
                            key={item.num}
                            className="flex flex-col gap-4 rounded-2xl border border-[#d8ceb6]/75 bg-[#f5efe3]/70 p-6 transition-colors duration-300 hover:border-[#4a5a22]/45 hover:bg-[#f5efe3]"
                          >
                            <div className="flex items-center justify-between border-b border-[#d8ceb6]/70 pb-3">
                              <span className="font-serif text-3xl font-light leading-none tabular-nums text-[#4a5a22]">
                                {item.num}
                              </span>
                              <span className="text-[11px] font-medium text-[#6b6048]">
                                {t(currentMeta.label)}
                              </span>
                            </div>
                            <p className="text-sm font-light leading-relaxed text-[#4a4232] sm:text-base">
                              {Array.isArray(parts)
                                ? parts.map((p, idx) =>
                                    p.bold ? (
                                      <strong
                                        key={idx}
                                        className="font-semibold text-[#2d2618]"
                                      >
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
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE_LUX }}
                className="space-y-10"
              >
                <div className="flex flex-col justify-between gap-6 border-b border-[#d8ceb6] pb-8 md:flex-row md:items-end">
                  <div className="max-w-2xl space-y-2.5">
                    <h2 className="font-serif text-4xl font-light tracking-[-0.03em] text-[#2d2618] sm:text-5xl">
                      {t({ es: 'Reforestaciones', en: 'Reforestations' })}
                    </h2>
                    <p className="text-sm font-light leading-relaxed text-[#5c523e] sm:text-base">
                      {t({
                        es: 'Jornadas territoriales de plantación, recuperación de cobertura vegetal y cuidado post-plantación en coordinación con comunidades y voluntariado.',
                        en: 'Territorial planting drives, vegetation cover recovery and post-planting care in coordination with local communities and volunteers.',
                      })}
                    </p>
                  </div>

                  {/* Filtro de jornadas */}
                  <div className="inline-flex items-center gap-1 self-start rounded-full border border-[#d8ceb6] bg-[#eae4d2] p-1.5 md:self-auto">
                    {[
                      { id: 'todas', label: { es: 'Todas', en: 'All' } },
                      { id: '2025', label: { es: '2025', en: '2025' } },
                      { id: '2024', label: { es: '2024', en: '2024' } },
                    ].map((f) => {
                      const isFilterActive = reforestacionFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          aria-pressed={isFilterActive}
                          onClick={() => setReforestacionFilter(f.id)}
                          className={`relative min-h-9 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                            isFilterActive
                              ? 'text-[#f5efe3]'
                              : 'text-[#5c523e] hover:text-[#2d2618]'
                          }`}
                        >
                          {isFilterActive && (
                            <motion.span
                              layoutId="acalote-ref-filter"
                              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                              className="absolute inset-0 rounded-full bg-[#4a5a22]"
                            />
                          )}
                          <span className="relative z-10">{t(f.label)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {filteredReforestaciones.length === 0 ? (
                  <div className="rounded-3xl border border-[#d8ceb6] bg-[#faf6ed] p-12 text-center">
                    <p className="font-serif text-xl text-[#2d2618]">
                      {t({
                        es: 'No hay jornadas registradas para este periodo.',
                        en: 'No planting drives recorded for this period.',
                      })}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
                    <AnimatePresence mode="popLayout">
                      {filteredReforestaciones.map((item) => (
                        <motion.article
                          layout
                          key={item.id}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.35, ease: EASE_LUX }}
                          className="group flex flex-col overflow-hidden rounded-3xl border border-[#d8ceb6]/80 bg-[#faf6ed] transition-shadow duration-500 hover:shadow-[0_24px_54px_-28px_rgba(45,38,24,0.22)]"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden bg-[#eae4d2]">
                            <img
                              src={item.img}
                              alt={t(item.title)}
                              className="h-full w-full object-cover saturate-[0.86] transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#192214]/60 via-transparent to-transparent" />
                            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                              <span className="rounded-full bg-[#f5efe3]/95 px-3 py-1 text-xs font-semibold tabular-nums text-[#2d2618] shadow-sm">
                                {item.trees} {t({ es: 'árboles', en: 'trees' })}
                              </span>
                              <span className="rounded-full border border-white/25 bg-[#192214]/55 px-3 py-1 text-[11px] font-medium tabular-nums text-white backdrop-blur-sm">
                                {item.year}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-1 flex-col gap-3.5 p-6">
                            <div className="flex flex-col gap-1.5 text-xs text-[#6b6048]">
                              <span className="inline-flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#4a5a22]" />
                                {t(item.date)}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#4a5a22]" />
                                {t(item.location)}
                              </span>
                            </div>

                            <h3 className="font-serif text-xl font-normal leading-snug text-[#2d2618] sm:text-2xl">
                              {t(item.title)}
                            </h3>

                            <p className="text-sm font-light leading-relaxed text-[#5c523e]">
                              {t(item.desc)}
                            </p>
                          </div>
                        </motion.article>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </motion.section>
            )}

            {/* ─── 06. AuA 2025 (AGRADECIMIENTO A DONADORES) ─── */}
            {activeTab === 'aua2025' && (
              <motion.section
                key="aua2025"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE_LUX }}
                className="space-y-8"
              >
                <div className="space-y-10 rounded-3xl border border-[#d8ceb6]/80 bg-[#faf6ed] p-6 shadow-[0_24px_60px_-32px_rgba(45,38,24,0.12)] sm:p-10 lg:p-14">
                  <div className="mx-auto max-w-2xl space-y-4 text-center">
                    <h2 className="font-serif text-3xl font-light leading-[1.12] tracking-[-0.025em] text-[#2d2618] text-balance sm:text-4xl md:text-5xl">
                      {t({
                        es: 'Gracias a cada uno de nuestros donadores',
                        en: 'Thank you to each of our donors',
                      })}
                    </h2>

                    <p className="text-sm font-light leading-relaxed text-[#5c523e] sm:text-base">
                      {t({
                        es: 'Su respaldo en árboles, adopción y herramientas hace posible sostener las jornadas de restauración en territorio.',
                        en: 'Your support in trees, adoptions and field tools makes sustained territorial restoration possible.',
                      })}
                    </p>
                  </div>

                  {/* Cuadrícula simétrica de reconocimiento a donadores */}
                  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 text-left sm:grid-cols-2">
                    {donors.map((d, idx) => {
                      const parts = d.parts?.[lang] || d.parts?.es || [];
                      return (
                        <div
                          key={idx}
                          className="flex flex-col justify-between gap-4 rounded-2xl border border-[#d8ceb6]/80 bg-[#f5efe3]/80 p-6 transition-colors duration-300 hover:border-[#4a5a22]/50 hover:bg-[#f5efe3]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="font-serif text-xs font-semibold tabular-nums text-[#4a5a22]">
                                0{idx + 1}
                              </span>
                              <h3 className="mt-0.5 font-serif text-xl font-normal text-[#2d2618]">
                                {d.name}
                              </h3>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#4a5a22]/10 px-3 py-1 text-xs font-semibold tabular-nums text-[#4a5a22]">
                              {t(d.badge)}
                            </span>
                          </div>
                          <p className="text-sm font-light leading-relaxed text-[#5c523e]">
                            {Array.isArray(parts)
                              ? parts.map((p, i) =>
                                  p.bold ? (
                                    <strong key={i} className="font-semibold text-[#2d2618]">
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
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#d8ceb6] bg-[#eae4d2]">
                    <img
                      src="/images/acalote/acalote-comunidad-voluntarios.webp"
                      alt={t({
                        es: 'Voluntariado y donadores en jornada de reforestación',
                        en: 'Volunteers and donors during reforestation drive',
                      })}
                      className="h-full w-full object-cover saturate-[0.86]"
                      style={{ objectPosition: 'center 42%' }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#192214]/65 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-[#f5efe3]">
                      <span className="font-serif text-base font-light sm:text-lg">
                        {t({
                          es: 'Alianza comunitaria y voluntariado 2025',
                          en: 'Community alliance & 2025 volunteers',
                        })}
                      </span>
                      <span className="text-xs font-medium tabular-nums text-[#d8e3b2]">
                        7,634+ {t({ es: 'árboles adoptados', en: 'trees adopted' })}
                      </span>
                    </div>
                  </div>

                  {/* CTA de participación */}
                  <div className="flex justify-center pt-2">
                    <Link
                      to="/contacto"
                      className="group inline-flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#4a5a22] px-7 text-sm font-semibold text-[#f5efe3] shadow-[0_12px_28px_-12px_rgba(74,90,34,0.55)] transition-all duration-300 hover:bg-[#334215] active:scale-[0.98]"
                    >
                      <span>
                        {t({
                          es: 'Sumarme como donador o voluntario',
                          en: 'Join as a donor or volunteer',
                        })}
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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
