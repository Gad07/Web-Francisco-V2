import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero.jsx';
import FooterNav from '../components/FooterNav.jsx';
import RealWorldMap from '../components/RealWorldMap.jsx';
import { useI18n } from '../i18n/index.jsx';

const SEDE_DETAILS = {
  mexico: {
    subtitle: {
      es: 'Coordinación Institucional y Acción Territorial',
      en: 'Institutional Coordination and Territorial Action',
    },
    desc: {
      es: 'México constituye el centro de coordinación estratégica del Consejo Global Ambiental. Desde aquí articulamos iniciativas nacionales e internacionales de gobernanza ambiental, restauración ecológica, justicia ambiental y desarrollo sostenible, mediante la cooperación entre instituciones, comunidades, academia y sociedad civil.',
      en: 'Mexico constitutes the strategic coordination center of the Global Environmental Council. From here we articulate national and international initiatives in environmental governance, ecological restoration, environmental justice and sustainable development, through cooperation among institutions, communities, academia and civil society.',
    },
    articulacion: [
      {
        label: { es: 'Coordinación nacional:', en: 'National coordination:' },
        text: {
          es: 'Formulación de estrategias territoriales, propuestas de política pública y proyectos alineados con la Agenda 2030.',
          en: 'Formulation of territorial strategies, public policy proposals and projects aligned with the 2030 Agenda.',
        },
      },
      {
        label: { es: 'Proyectos e iniciativas:', en: 'Projects and initiatives:' },
        text: {
          es: 'Restauración de ecosistemas, seguridad hídrica, conservación de biodiversidad, educación ambiental y sistemas agroalimentarios sostenibles.',
          en: 'Ecosystem restoration, water security, biodiversity conservation, environmental education and sustainable agri-food systems.',
        },
      },
      {
        label: { es: 'Cooperación:', en: 'Cooperation:' },
        text: {
          es: 'Vinculación con instituciones públicas, universidades, organizaciones civiles y actores internacionales para fortalecer capacidades e impulsar iniciativas conjuntas.',
          en: 'Linkage with public institutions, universities, civil society organizations and international actors to strengthen capacities and promote joint initiatives.',
        },
      },
    ],
  },
  canada: {
    subtitle: {
      es: 'Cooperación Técnica y Restauración Ecológica',
      en: 'Technical Cooperation and Ecological Restoration',
    },
    desc: {
      es: 'Canadá representa un espacio estratégico para el intercambio de conocimientos y experiencias en conservación de la biodiversidad, infraestructura verde y restauración urbana. El Consejo Global Ambiental promueve la colaboración técnica y el diálogo institucional para identificar soluciones sostenibles que puedan adaptarse a distintos contextos territoriales.',
      en: 'Canada represents a strategic space for exchanging knowledge and experiences in biodiversity conservation, green infrastructure and urban restoration. The Global Environmental Council promotes technical collaboration and institutional dialogue to identify sustainable solutions adaptable to different territorial contexts.',
    },
    articulacion: [
      {
        label: { es: 'Cooperación técnica:', en: 'Technical cooperation:' },
        text: {
          es: 'Intercambio de experiencias sobre restauración ecológica, arbolado urbano, conectividad ambiental y participación comunitaria.',
          en: 'Exchange of experiences on ecological restoration, urban forestry, environmental connectivity and community participation.',
        },
      },
      {
        label: { es: 'Experiencia territorial:', en: 'Territorial experience:' },
        text: {
          es: 'Visitas técnicas y actividades de intercambio desarrolladas en Ontario y Quebec, orientadas al conocimiento de modelos de gestión ambiental.',
          en: 'Technical visits and exchange activities carried out in Ontario and Quebec, focused on understanding environmental management models.',
        },
      },
      {
        label: { es: 'Vinculación internacional:', en: 'International linkage:' },
        text: {
          es: 'Acercamientos con organizaciones especializadas, instituciones académicas y representaciones diplomáticas para explorar iniciativas de cooperación México–Canadá.',
          en: 'Outreach with specialized organizations, academic institutions and diplomatic representations to explore Mexico–Canada cooperation initiatives.',
        },
      },
    ],
  },
  colombia: {
    subtitle: {
      es: 'Cooperación Académica y Desarrollo Territorial',
      en: 'Academic Cooperation and Territorial Development',
    },
    desc: {
      es: 'Colombia constituye un espacio prioritario para fortalecer el intercambio académico, la investigación aplicada y la cooperación regional en desarrollo sostenible. El Consejo Global Ambiental impulsa vínculos con instituciones educativas y actores territoriales para promover soluciones compartidas frente a los desafíos ambientales de América Latina.',
      en: 'Colombia constitutes a priority space for strengthening academic exchange, applied research and regional cooperation in sustainable development. The Global Environmental Council fosters ties with educational institutions and territorial actors to promote shared solutions to environmental challenges in Latin America.',
    },
    articulacion: [
      {
        label: { es: 'Cooperación académica:', en: 'Academic cooperation:' },
        text: {
          es: 'Vinculación con universidades e instituciones de educación superior para promover investigación, formación especializada e intercambio de conocimientos.',
          en: 'Linkage with universities and higher education institutions to promote research, specialized training and knowledge exchange.',
        },
      },
      {
        label: { es: 'Iniciativas de colaboración:', en: 'Collaboration initiatives:' },
        text: {
          es: 'Desarrollo de agendas académicas y propuestas de cooperación en regeneración territorial, sostenibilidad e innovación ambiental.',
          en: 'Development of academic agendas and cooperation proposals in territorial regeneration, sustainability and environmental innovation.',
        },
      },
      {
        label: { es: 'Proyección regional:', en: 'Regional projection:' },
        text: {
          es: 'Articulación de oportunidades de colaboración México–Colombia mediante encuentros académicos, misiones técnicas y espacios de diálogo interinstitucional.',
          en: 'Articulation of Mexico–Colombia collaboration opportunities through academic gatherings, technical missions and inter-institutional dialogue spaces.',
        },
      },
    ],
  },
  costarica: {
    subtitle: {
      es: 'Vinculación Ambiental y Cooperación Regional',
      en: 'Environmental Linkage and Regional Cooperation',
    },
    desc: {
      es: 'Costa Rica forma parte de los países contemplados en la proyección internacional del Consejo Global Ambiental por su relevancia en materia de conservación de la biodiversidad y desarrollo sostenible. Buscamos fortalecer espacios de intercambio técnico e institucional que favorezcan nuevas oportunidades de cooperación ambiental en Centroamérica.',
      en: 'Costa Rica is part of the countries contemplated in the international projection of the Global Environmental Council due to its relevance in biodiversity conservation and sustainable development. We seek to strengthen technical and institutional exchange spaces that foster new environmental cooperation opportunities in Central America.',
    },
    articulacion: [
      {
        label: { es: 'Áreas prioritarias:', en: 'Priority areas:' },
        text: {
          es: 'Conservación de biodiversidad, restauración ecológica, educación ambiental y soluciones basadas en la naturaleza.',
          en: 'Biodiversity conservation, ecological restoration, environmental education and nature-based solutions.',
        },
      },
      {
        label: { es: 'Proyección de iniciativas:', en: 'Initiative projection:' },
        text: {
          es: 'Identificación de oportunidades de colaboración técnica, académica y comunitaria en materia de sostenibilidad.',
          en: 'Identification of technical, academic and community collaboration opportunities in sustainability.',
        },
      },
      {
        label: { es: 'Cooperación regional:', en: 'Regional cooperation:' },
        text: {
          es: 'Desarrollo de acercamientos institucionales para promover el intercambio de experiencias y la formulación de iniciativas conjuntas.',
          en: 'Development of institutional outreach to promote the exchange of experiences and the formulation of joint initiatives.',
        },
      },
    ],
  },
  espana: {
    subtitle: {
      es: 'Vinculación Europea y Cooperación para la Sostenibilidad',
      en: 'European Linkage and Cooperation for Sustainability',
    },
    desc: {
      es: 'España representa una oportunidad estratégica para ampliar la vinculación del Consejo Global Ambiental con instituciones y redes europeas dedicadas al desarrollo sostenible. Nuestra proyección busca facilitar el intercambio de conocimientos, la cooperación académica y la identificación de iniciativas ambientales de interés compartido.',
      en: 'Spain represents a strategic opportunity to expand the linkage of the Global Environmental Council with European institutions and networks dedicated to sustainable development. Our projection seeks to facilitate knowledge exchange, academic cooperation and the identification of environmental initiatives of shared interest.',
    },
    articulacion: [
      {
        label: { es: 'Áreas de interés:', en: 'Areas of interest:' },
        text: {
          es: 'Gobernanza ambiental, cambio climático, restauración ecológica, economía circular y desarrollo territorial sostenible.',
          en: 'Environmental governance, climate change, ecological restoration, circular economy and sustainable territorial development.',
        },
      },
      {
        label: { es: 'Proyección de cooperación:', en: 'Cooperation projection:' },
        text: {
          es: 'Exploración de oportunidades de colaboración con universidades, centros de investigación y organizaciones especializadas.',
          en: 'Exploration of collaboration opportunities with universities, research centers and specialized organizations.',
        },
      },
      {
        label: { es: 'Vinculación internacional:', en: 'International linkage:' },
        text: {
          es: 'Identificación de espacios de cooperación México–España y de intercambio de buenas prácticas ambientales entre América y Europa.',
          en: 'Identification of Mexico–Spain cooperation spaces and exchange of environmental best practices between the Americas and Europe.',
        },
      },
    ],
  },
};

export default function GlobalPresence() {
  const { t } = useI18n();
  const [activeCountryId, setActiveCountryId] = useState('mexico');
  const [showInfo, setShowInfo] = useState(true);

  const handleSelectSede = (id) => {
    setActiveCountryId(id);
    setShowInfo(true);
  };

  const handleCloseInfo = () => {
    setShowInfo(false);
  };

  const sedesList = [
    {
      id: 'mexico',
      num: '01',
      country: { es: 'México', en: 'Mexico' },
      city: { es: 'Ciudad de México', en: 'Mexico City' },
      sedeType: { es: 'Coordinación Institucional y Acción Territorial', en: 'Institutional Coordination and Territorial Action' },
      code: 'MX',
      lat: 23.6345,
      lon: -102.5528,
      status: { es: 'Sede Global y País de Origen', en: 'Global HQ & Country of Origin' },
      email: 'info@consejoglobalambiental.com',
    },
    {
      id: 'canada',
      num: '02',
      country: { es: 'Canadá', en: 'Canada' },
      city: { es: 'Toronto / Ottawa / Montreal', en: 'Toronto / Ottawa / Montreal' },
      sedeType: { es: 'Cooperación Técnica y Restauración Ecológica', en: 'Technical Cooperation and Ecological Restoration' },
      code: 'CA',
      lat: 56.1304,
      lon: -106.3468,
      status: { es: 'Agenda de Cooperación e Intercambio', en: 'Cooperation & Exchange Agenda' },
      email: 'info@councilforgreenaction.com',
    },
    {
      id: 'colombia',
      num: '03',
      country: { es: 'Colombia', en: 'Colombia' },
      city: { es: 'Bogotá D.C.', en: 'Bogota D.C.' },
      sedeType: { es: 'Cooperación Académica y Desarrollo Territorial', en: 'Academic Cooperation and Territorial Development' },
      code: 'CO',
      lat: 4.5709,
      lon: -74.2973,
      status: { es: 'Intercambio de Conocimiento', en: 'Knowledge Exchange' },
      email: 'info@consejoglobalambiental.com',
    },
    {
      id: 'costarica',
      num: '04',
      country: { es: 'Costa Rica', en: 'Costa Rica' },
      city: { es: 'San José', en: 'San Jose' },
      sedeType: { es: 'Vinculación Ambiental y Cooperación Regional', en: 'Environmental Linkage and Regional Cooperation' },
      code: 'CR',
      lat: 9.7489,
      lon: -83.7534,
      status: { es: 'Exploración de Mecanismos de Cooperación', en: 'Exploration of Cooperation Mechanisms' },
      email: 'info@consejoglobalambiental.com',
    },
    {
      id: 'espana',
      num: '05',
      country: { es: 'España', en: 'Spain' },
      city: { es: 'Madrid', en: 'Madrid' },
      sedeType: { es: 'Vinculación Europea y Cooperación para la Sostenibilidad', en: 'European Linkage and Cooperation for Sustainability' },
      code: 'ES',
      lat: 40.4637,
      lon: -3.7492,
      status: { es: 'Interlocución Institucional', en: 'Institutional Dialogue' },
      email: 'info@consejoglobalambiental.com',
    },
  ];

  const strategicPillars = [
    {
      num: '01.',
      title: { es: 'Gobernanza y Política Pública', en: 'Governance and Public Policy' },
      desc: {
        es: 'Articulamos propuestas, diálogo institucional y agendas compartidas para fortalecer decisiones ambientales y territoriales.',
        en: 'We articulate proposals, institutional dialogue and shared agendas to strengthen environmental and territorial decisions.',
      },
    },
    {
      num: '02.',
      title: { es: 'Cooperación Técnica y Académica', en: 'Technical and Academic Cooperation' },
      desc: {
        es: 'Promovemos el intercambio de conocimiento, investigación y experiencias para desarrollar soluciones sostenibles.',
        en: 'We promote the exchange of knowledge, research and experiences to develop sustainable solutions.',
      },
    },
    {
      num: '03.',
      title: { es: 'Acción y Desarrollo Territorial', en: 'Action and Territorial Development' },
      desc: {
        es: 'Impulsamos iniciativas de restauración, educación, justicia ambiental y participación comunitaria.',
        en: 'We drive initiatives in restoration, education, environmental justice and community participation.',
      },
    },
    {
      num: '04.',
      title: { es: 'Alianzas Internacionales', en: 'International Alliances' },
      desc: {
        es: 'Conectamos instituciones y organizaciones para fortalecer capacidades y explorar proyectos de cooperación.',
        en: 'We connect institutions and organizations to strengthen capacities and explore cooperation projects.',
      },
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5efe3] text-[#2d2618] font-sans flex flex-col justify-between">
      <div>
        {/* ─── PAGE HERO EDITORIAL ─── */}
        <PageHero
          titleWhite={{ es: 'Presencia global,', en: 'Global presence,' }}
          titleGreen={{ es: 'acción compartida.', en: 'shared action.' }}
          description={{
            es: 'El Consejo Global Ambiental articula vínculos de cooperación en América y Europa para promover el intercambio de conocimientos, fortalecer capacidades institucionales e impulsar soluciones frente a los desafíos del desarrollo sostenible.',
            en: 'The Global Environmental Council articulates cooperation ties across the Americas and Europe to promote knowledge exchange, strengthen institutional capacities and drive solutions to sustainable development challenges.',
          }}
          bgImage="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1600&h=900&fit=crop&auto=format"
        />

        {/* ─── SECCIÓN EDITORIAL: CARTOGRAFÍA Y COOPERACIÓN TERRITORIAL ─── */}
        <section className="pt-16 sm:pt-24 pb-20 px-4 sm:px-8 md:px-16 lg:px-20 max-w-7xl mx-auto w-full">
          
          {/* Cabecera Editorial */}
          <div className="pb-8 border-b border-[#d8ceb6]/70 mb-10">
            <div className="space-y-3 text-center max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2d2618] font-light leading-[1.12]">
                {t({ es: 'Explora', en: 'Explore' })}
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-[#635741] font-light leading-relaxed">
                {t({
                  es: 'Nuestra proyección internacional integra gobernanza ambiental, conservación de la biodiversidad, justicia ambiental, educación e investigación, mediante el diálogo y la colaboración entre instituciones, comunidades y organizaciones de distintos países.',
                  en: 'Our international projection integrates environmental governance, biodiversity conservation, environmental justice, education and research, through dialogue and collaboration among institutions, communities and organizations across different countries.',
                })}
              </p>
            </div>
          </div>

          {/* ─── BOTONES SELECTORES DE PAÍSES (ARRIBA DEL MAPA) ─── */}
          <div className="flex items-center justify-start sm:justify-center mb-10 px-0 sm:px-2">
            <div className="country-tabs-scroll inline-flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#eae4d2]/80 border border-[#d8ceb6] shadow-xs w-full sm:w-auto">
              {sedesList.map((sede) => {
                const isActive = activeCountryId === sede.id;
                return (
                  <button
                    key={sede.id}
                    type="button"
                    onClick={() => handleSelectSede(sede.id)}
                    className={`px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-sans transition-all duration-200 cursor-pointer flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#3a4a18] text-white font-semibold shadow-xs'
                        : 'text-[#6b6048] hover:text-[#2d2618] hover:bg-[#f5efe3]/90 font-medium'
                    }`}
                  >
                    <img
                      src={`https://flagcdn.com/w40/${sede.code.toLowerCase()}.png`}
                      alt={t(sede.country)}
                      className="w-4 h-3 object-cover rounded-xs shadow-2xs shrink-0"
                    />
                    <span>{t(sede.country)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ─── MAPA + PANEL DE SEDE ─── */}
          <div className="mb-20 flex flex-col lg:flex-row gap-6 items-stretch overflow-hidden">
            <motion.div
              layout
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className={showInfo ? 'w-full lg:w-[50%] shrink-0' : 'w-full shrink-0'}
            >
              <RealWorldMap
                sedes={sedesList}
                activeSedeId={activeCountryId}
                onSelectSede={handleSelectSede}
                isCompact={showInfo}
              />
            </motion.div>

            <AnimatePresence>
              {showInfo && (() => {
                const sede = sedesList.find((s) => s.id === activeCountryId) || sedesList[0];
                const info = SEDE_DETAILS[sede.id];
                return (
                  <motion.div
                    key="hq-info-panel"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex-1 min-w-0 flex flex-col"
                  >
                    <aside className="w-full h-full rounded-3xl border border-[#d8ceb6] bg-[#eae4d2]/70 p-6 sm:p-8 lg:p-9 flex flex-col justify-between overflow-hidden">
                      <div className="space-y-4 min-w-0">
                        {/* Cabecera con Título de Sede y botón de cierre */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <h3 className="font-serif text-3xl sm:text-4xl text-[#2d2618] font-light leading-tight">
                              {t(sede.country)}
                            </h3>
                            <p className="font-serif italic text-[#4a5a22] text-base sm:text-lg mt-1">
                              {t(info.subtitle)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleCloseInfo}
                            aria-label={t({ es: 'Cerrar', en: 'Close' })}
                            className="w-8 h-8 rounded-full border border-[#d8ceb6] text-[#635741] hover:text-[#2d2618] hover:border-[#4a5a22] hover:bg-[#f5efe3] flex items-center justify-center transition-colors cursor-pointer shrink-0 mt-1"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>

                        {/* Resumen institucional */}
                        <p className="text-sm text-[#554a37] font-light leading-relaxed">
                          {t(info.desc)}
                        </p>

                        {/* Articulación y vinculación institucional */}
                        {info.articulacion && info.articulacion.length > 0 && (
                          <div className="pt-3 border-t border-[#d8ceb6]/60 space-y-3">
                            <span className="font-serif italic text-sm text-[#4a5a22] block font-medium">
                              {t({ es: 'Articulación y vinculación institucional:', en: 'Institutional articulation and linkage:' })}
                            </span>
                            <div className="space-y-2.5">
                              {info.articulacion.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#554a37]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#4a5a22] mt-1.5 shrink-0" />
                                  <p className="leading-relaxed">
                                    <span className="font-semibold text-[#2d2618] mr-1.5">{t(item.label)}</span>
                                    <span className="text-[#554a37] font-light">{t(item.text)}</span>
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Footer del panel */}
                      <div className="pt-4 mt-5 border-t border-[#d8ceb6] flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="text-[10px] text-[#7a6e58] block leading-tight">
                            {t({ es: 'Contacto institucional', en: 'Institutional contact' })}
                          </span>
                          <a
                            href={`mailto:${sede.email}`}
                            className="text-xs text-[#4a5a22] hover:underline font-medium truncate block"
                          >
                            {sede.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            to="/comunicacion"
                            className="text-xs text-[#554a37] hover:text-[#2d2618] px-3.5 py-2 rounded-full border border-[#d8ceb6] hover:border-[#4a5a22] transition-colors font-medium"
                          >
                            {t({ es: 'Comunicación', en: 'News' })} &rarr;
                          </Link>
                          <Link
                            to="/contacto"
                            className="inline-flex items-center gap-1.5 bg-[#4a5a22] hover:bg-[#3a4a18] text-[#f5efe3] rounded-full px-4 py-2 text-xs font-medium transition-all shadow-sm"
                          >
                            <span>{t({ es: 'Contactar', en: 'Contact' })}</span>
                            <span aria-hidden="true">&rarr;</span>
                          </Link>
                        </div>
                      </div>
                    </aside>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* ─── PILARES DE COOPERACIÓN Y ACCIÓN GLOBAL (01 AL 04) ─── */}
          <div className="pt-12 border-t border-[#d8ceb6]/70">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#2d2618] font-light">
                {t({ es: 'Pilares de cooperación y', en: 'Pillars of cooperation and' })}{' '}
                <span className="italic text-[#4a5a22] font-normal">
                  {t({ es: 'acción global', en: 'global action' })}
                </span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {strategicPillars.map((step) => (
                <div
                  key={step.num}
                  className="pt-4 border-t border-[#d8ceb6] flex flex-col justify-between"
                >
                  <span className="font-serif italic text-lg text-[#4a5a22] mb-2 block">
                    {step.num}
                  </span>
                  <div>
                    <h5 className="font-serif text-lg text-[#2d2618] mb-1.5 font-normal">
                      {t(step.title)}
                    </h5>
                    <p className="text-xs text-[#635741] font-light leading-relaxed">
                      {t(step.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── CIERRE INSTITUCIONAL ─── */}
          <div className="mt-20 pt-8 border-t border-[#d8ceb6]/70 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="font-serif text-2xl sm:text-[28px] text-[#2d2618] font-light leading-snug max-w-xl">
              {t({
                es: 'Construimos alianzas que conectan territorios y generan oportunidades de cooperación.',
                en: 'We build alliances that connect territories and generate cooperation opportunities.',
              })}
            </h3>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2.5 bg-[#4a5a22] hover:bg-[#5a6b2a] text-[#f5efe3] rounded-full px-5 py-3 text-[11px] uppercase tracking-[0.14em] font-semibold transition-all duration-300 cursor-pointer shadow-sm"
              >
                <span>{t({ es: 'PROPONER COLABORACIÓN', en: 'PROPOSE COLLABORATION' })}</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7M3 12h18" />
                </svg>
              </Link>
              <Link
                to="/lineas-estrategicas"
                className="inline-flex items-center gap-2.5 border border-[#2d2618]/30 hover:border-[#4a5a22] text-[#2d2618] rounded-full px-5 py-3 text-[11px] uppercase tracking-[0.14em] font-semibold transition-all duration-300 cursor-pointer"
              >
                <span>{t({ es: 'CONOCER NUESTRA ACCIÓN', en: 'EXPLORE OUR ACTION' })}</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ─── FOOTER ─── */}
      <FooterNav />
    </div>
  );
}
