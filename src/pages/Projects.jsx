import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero.jsx';
import FooterNav from '../components/FooterNav.jsx';
import { useI18n } from '../i18n/index.jsx';

export default function Projects() {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const EASE = [0.22, 1, 0.36, 1];

  const projects = [
    {
      id: '01',
      code: 'P-01',
      tag: {
        es: 'SOBERANÍA ALIMENTARIA',
        en: 'FOOD SOVEREIGNTY',
      },
      shortTitle: {
        es: 'Territorios que Alimentan',
        en: 'Territories that Nourish',
      },
      title: {
        es: 'Territorios que Alimentan',
        en: 'Territories that Nourish',
      },
      subtitle: {
        es: 'Gobernanza ambiental para el Hambre Cero · Agrobiodiversidad y soberanía alimentaria',
        en: 'Environmental governance for Zero Hunger · Agrobiodiversity and food sovereignty',
      },
      metrics: [
        {
          val: '1,500',
          label: { es: 'semillas nativas registradas', en: 'native seeds registered' },
          note: { es: 'Resultado de gestión corregido', en: 'Verified management result' },
        },
        {
          val: '50',
          label: { es: 'especies nativas representadas', en: 'native species represented' },
          note: { es: 'Registro de biodiversidad', en: 'Biodiversity registry' },
        },
        {
          val: '29',
          label: { es: 'actividades de apropiación territorial', en: 'territorial appropriation activities' },
          note: { es: 'Indicador institucional relacionado', en: 'Related institutional indicator' },
        },
        {
          val: '1',
          label: { es: 'reconocimiento WESS 2026', en: 'WESS 2026 recognition' },
          note: { es: 'Distinción al proyecto', en: 'Project distinction' },
        },
      ],
      desc: {
        es: 'Promovemos la conservación de semillas nativas, el patrimonio biocultural y la participación comunitaria para fortalecer sistemas agroalimentarios sostenibles y proteger la diversidad de especies cultivadas y silvestres.',
        en: 'We promote native seed conservation, biocultural heritage and community participation to strengthen sustainable agri-food systems and protect the diversity of cultivated and wild species.',
      },
      challenge: {
        es: 'Pérdida de agrobiodiversidad, presión sobre los sistemas productivos y debilitamiento de los conocimientos locales relacionados con el manejo del territorio.',
        en: 'Loss of agrobiodiversity, pressure on productive systems and weakening of local knowledge related to territorial management.',
      },
      solution: {
        es: 'Gestión y conservación de semillas, prácticas agroecológicas, formación comunitaria y construcción de vínculos entre producción, biodiversidad y seguridad alimentaria.',
        en: 'Seed management and conservation, agroecological practices, community training and building links between production, biodiversity and food security.',
      },
      deliverables: [
        {
          es: 'Registro de semillas y especies nativas gestionadas.',
          en: 'Registry of managed native seeds and species.',
        },
        {
          es: 'Actividades de formación y apropiación territorial documentadas.',
          en: 'Documented training and territorial appropriation activities.',
        },
        {
          es: 'Ficha del proyecto y evidencia del reconocimiento WESS 2026.',
          en: 'Project profile and evidence of the WESS 2026 recognition.',
        },
      ],
      ods: ['2', '4', '12', '15', '17'],
      closing: {
        title: {
          es: 'Conservar la agrobiodiversidad es fortalecer los sistemas alimentarios del futuro.',
          en: 'Conserving agrobiodiversity means strengthening the food systems of the future.',
        },
        text: {
          es: 'Conoce la experiencia de Territorios que Alimentan y sus resultados documentados.',
          en: 'Discover the experience of Territories that Nourish and its documented results.',
        },
        primaryBtn: { es: 'VER PROYECTO', en: 'VIEW PROJECT' },
        primaryLink: '/agenda-2030',
        secondaryBtn: { es: 'CONOCER RESULTADOS', en: 'EXPLORE RESULTS' },
        secondaryLink: '/comunicacion',
        validationNote: {
          es: 'Resultados institucionales y reconocimiento documentados; las 29 actividades son un indicador transversal del CGA.',
          en: 'Documented institutional results and recognition; the 29 activities represent a cross-cutting CGA indicator.',
        },
        sustento: {
          es: 'Informe institucional CGA, pp. 9 y 26; corrección institucional de 1,500 semillas de 50 especies; indicador validado de 29 actividades.',
          en: 'CGA Institutional Report, pp. 9 and 26; institutional validation of 1,500 seeds across 50 species; validated indicator of 29 activities.',
        },
      },
      photos: [
        {
          url: '/images/segunda-revision/cempa_2.jpg',
          position: 'center 45%',
          caption: { es: 'Campaña de acopio y valorización agroecológica de flor de cempasúchil', en: 'Marigold collection and agroecological valorization campaign' },
        },
        {
          url: '/images/wess/identidad-comunidad-territorio.webp',
          position: 'center 30%',
          caption: { es: 'Apropiación territorial y ceremonias bioculturales comunitarias', en: 'Territorial stewardship and community biocultural ceremonies' },
        },
        {
          url: '/images/wess/educacion-para-la-sostenibilidad.webp',
          position: 'center 25%',
          caption: { es: 'Talleres de educación para la sostenibilidad y agroecosistemas', en: 'Sustainability education and agroecosystem workshops' },
        },
        {
          url: '/images/wess/semillas-nativas-conservacion.webp',
          position: 'center 35%',
          caption: { es: 'Conservación de la agrobiodiversidad y resguardo de semillas nativas', en: 'Agrobiodiversity conservation and native seed preservation' },
        },
        {
          url: '/images/wess/milpa-chinampera.webp',
          position: 'center 40%',
          caption: { es: 'Cosecha tradicional en la milpa chinampera (maíz, frijol, calabaza y chile)', en: 'Traditional chinampa milpa harvest (maize, beans, squash & chili)' },
        },
        {
          url: '/images/wess/reconocimiento-internacional-wess-2026.webp',
          position: 'center 20%',
          caption: { es: 'Galardón Internacional WESS 2026 · Soluciones que Transforman el Planeta', en: 'WESS 2026 International Award · Solutions that Transform the Planet' },
        },
      ],
    },
    {
      id: '02',
      code: 'P-02',
      tag: {
        es: 'POLÍTICA PÚBLICA Y GOBERNANZA',
        en: 'PUBLIC POLICY & GOVERNANCE',
      },
      shortTitle: {
        es: 'Agendas Ambientales Estatales',
        en: 'State Environmental Agendas',
      },
      title: {
        es: 'Agendas Ambientales Estatales y Gobernanza Subnacional',
        en: 'State Environmental Agendas & Subnational Governance',
      },
      subtitle: {
        es: 'Planeación pública · Biodiversidad · Seguridad hídrica · Resiliencia climática',
        en: 'Public planning · Biodiversity · Water security · Climate resilience',
      },
      metrics: [
        {
          val: '3',
          label: { es: 'entidades con propuestas de alcance estatal', en: 'states with state-wide proposals' },
          note: { es: 'Guerrero, Nayarit y Estado de México', en: 'Guerrero, Nayarit and State of Mexico' },
        },
        {
          val: '2027–2033',
          label: { es: 'horizonte previsto de Guerrero Natural', en: 'projected horizon for Guerrero Natural' },
          note: { es: 'Periodo programático propuesto', en: 'Proposed programmatic period' },
        },
        {
          val: '6',
          label: { es: 'ejes de la propuesta integral de Nayarit', en: 'axes of the Nayarit integral proposal' },
          note: { es: 'Componentes temáticos identificados', en: 'Identified thematic components' },
        },
        {
          val: '2',
          label: { es: 'escalas de planeación', en: 'planning scales' },
          note: { es: 'Estatal y municipal', en: 'State and municipal' },
        },
      ],
      desc: {
        es: 'Diseñamos propuestas de planeación y política pública que integran restauración ecológica, conservación de la biodiversidad, seguridad hídrica y desarrollo biocultural a las agendas ambientales estatales y municipales.',
        en: 'We design planning and public policy proposals that integrate ecological restoration, biodiversity conservation, water security and biocultural development into state and municipal environmental agendas.',
      },
      challenge: {
        es: 'La fragmentación de políticas y capacidades institucionales dificulta articular prioridades ambientales, inversiones sostenibles y participación comunitaria en el territorio.',
        en: 'Policy fragmentation and institutional capacity gaps hinder the articulation of environmental priorities, sustainable investments and community participation in the territory.',
      },
      solution: {
        es: 'Diagnósticos territoriales, definición de ejes programáticos, metas e indicadores, articulación institucional y propuestas de seguimiento para agendas públicas de mediano y largo plazo.',
        en: 'Territorial diagnostics, programmatic axes definition, targets and indicators, institutional coordination and monitoring proposals for medium- and long-term public agendas.',
      },
      deliverables: [
        {
          es: 'Documentos ejecutivos y propuestas de agendas territoriales.',
          en: 'Executive documents and territorial agenda proposals.',
        },
        {
          es: 'Matrices de ejes, prioridades e indicadores de seguimiento.',
          en: 'Matrices of axes, priorities and monitoring indicators.',
        },
        {
          es: 'Rutas de implementación y cooperación interinstitucional.',
          en: 'Implementation roadmaps and inter-institutional cooperation.',
        },
      ],
      ods: ['6', '11', '13', '15', '16', '17'],
      closing: {
        title: {
          es: 'Agendas territoriales que conectan la planeación pública con las necesidades ambientales.',
          en: 'Territorial agendas connecting public planning with environmental needs.',
        },
        text: {
          es: 'Consulta los documentos de Guerrero, Nayarit y Estado de México.',
          en: 'Consult the documents for Guerrero, Nayarit and the State of Mexico.',
        },
        primaryBtn: { es: 'CONSULTAR AGENDAS', en: 'CONSULT AGENDAS' },
        primaryLink: '/lineas-estrategicas',
        secondaryBtn: { es: 'VER DOCUMENTOS', en: 'VIEW DOCUMENTS' },
        secondaryLink: '/comunicacion',
        sustento: {
          es: 'Guerrero Natural 2033 (2027–2033), Proyecto Integral Socioambiental de Nayarit (6 ejes), Bosques de Vida del Estado de México.',
          en: 'Guerrero Natural 2033 (2027–2033), Integral Socio-Environmental Project of Nayarit (6 axes), Living Forests of the State of Mexico.',
        },
      },
      photos: [
        {
          url: '/images/reuniones-autoridades/luis_con_el_senador_de_slp.jpeg',
          position: 'center 24%',
          caption: { es: 'Mesas técnicas de deliberación de política pública y gobernanza subnacional', en: 'Technical roundtables on public policy and subnational governance' },
        },
        {
          url: '/agendas-ambientales.jpg',
          position: 'center 35%',
          caption: { es: 'Mesas técnicas de deliberación de política pública ambiental', en: 'Environmental public policy technical roundtables' },
        },
        {
          url: '/images/reuniones-autoridades/luis_diputado_jaime_natale.jpeg',
          position: 'center 36%',
          caption: { es: 'Diálogo con comisiones legislativas y ambientales estatales', en: 'Dialogue with state legislative and environmental committees' },
        },
        {
          url: '/agendas-ambientales-2.jpg',
          position: 'center 35%',
          caption: { es: 'Comisiones de diálogo institucional y vinculación legislativa', en: 'Institutional dialogue and legislative liaison committees' },
        },
      ],
    },
    {
      id: '03',
      code: 'P-03',
      tag: {
        es: 'GESTIÓN Y EVALUACIÓN',
        en: 'MANAGEMENT & EVALUATION',
      },
      shortTitle: {
        es: 'Gobernanza y Sostenibilidad ESG',
        en: 'ESG Governance & Sustainability',
      },
      title: {
        es: 'Gobernanza y Sostenibilidad ESG',
        en: 'ESG Governance & Sustainability',
      },
      subtitle: {
        es: 'Dimensiones ambiental, social y de gobernanza · Indicadores · Agenda 2030',
        en: 'Environmental, social and governance dimensions · Indicators · 2030 Agenda',
      },
      metrics: [
        {
          val: '3',
          label: { es: 'dimensiones del marco ESG', en: 'ESG framework dimensions' },
          note: { es: 'Ambiental, social y gobernanza', en: 'Environmental, social and governance' },
        },
        {
          val: '10',
          label: { es: 'líneas estratégicas del CGA', en: 'CGA strategic lines' },
          note: { es: 'Marco de actuación institucional', en: 'Institutional action framework' },
        },
        {
          val: '17',
          label: { es: 'ODS como referencia global', en: 'SDGs as global reference' },
          note: { es: 'No impacto acreditado en todos', en: 'Global reference framework' },
        },
        {
          val: '3',
          label: { es: 'entregables metodológicos', en: 'methodological deliverables' },
          note: { es: 'Diagnóstico, matriz de indicadores y hoja de ruta', en: 'Diagnostic, indicator matrix and roadmap' },
        },
      ],
      desc: {
        es: 'Proponemos herramientas de diagnóstico, seguimiento e indicadores que faciliten integrar criterios ambientales, sociales y de gobernanza en decisiones institucionales y proyectos de desarrollo sostenible.',
        en: 'We propose diagnostic, monitoring and indicator tools that facilitate integrating environmental, social and governance criteria into institutional decisions and sustainable development projects.',
      },
      challenge: {
        es: 'La dispersión de información y la ausencia de indicadores comparables dificultan distinguir compromisos, metas, riesgos y resultados verificables de sostenibilidad.',
        en: 'Information dispersion and the lack of comparable indicators make it difficult to distinguish commitments, targets, risks and verifiable sustainability results.',
      },
      solution: {
        es: 'Evaluación inicial, identificación de riesgos y oportunidades, vinculación de indicadores con ODS relevantes y construcción de mecanismos de transparencia y seguimiento.',
        en: 'Initial assessment, identification of risks and opportunities, linking indicators with relevant SDGs and building transparency and monitoring mechanisms.',
      },
      deliverables: [
        {
          es: 'Diagnóstico de sostenibilidad y gobernanza.',
          en: 'Sustainability and governance diagnostic.',
        },
        {
          es: 'Matriz de indicadores y alineación ESG–ODS.',
          en: 'Indicator matrix and ESG–SDG alignment.',
        },
        {
          es: 'Hoja de ruta de mejora con responsables y plazos.',
          en: 'Improvement roadmap with responsibilities and timelines.',
        },
      ],
      ods: ['8', '9', '12', '16', '17'],
      closing: {
        title: {
          es: 'Medir con rigor para decidir mejor y demostrar avances.',
          en: 'Measure with rigor to make better decisions and demonstrate progress.',
        },
        text: {
          es: 'Marco de trabajo propuesto para fortalecer la gestión sostenible.',
          en: 'Proposed framework to strengthen sustainable management.',
        },
        primaryBtn: { es: 'VER ENFOQUE ESG', en: 'VIEW ESG APPROACH' },
        primaryLink: '/gobernanza',
        secondaryBtn: { es: 'CONSULTAR METODOLOGÍA', en: 'CONSULT METHODOLOGY' },
        secondaryLink: '/lineas-estrategicas',
        sustento: {
          es: 'Estructura de las 10 líneas del CGA y marco universal de 17 ODS. No hay un informe de resultados ESG específico entre los archivos compartidos.',
          en: 'Structure of the 10 CGA strategic lines and universal framework of 17 SDGs.',
        },
      },
      photos: [
        {
          url: '/estrategias-esg.jpg',
          position: 'center 20%',
          caption: { es: 'Intervención en tribuna sobre gobernanza ambiental y marcos de debida diligencia', en: 'Keynote address on environmental governance and due diligence frameworks' },
        },
        {
          url: '/images/reuniones-autoridades/luis_sergio_contreras_comce.jpeg',
          position: 'center 26%',
          caption: { es: 'Alianzas y evaluación con sectores productivos y empresariales', en: 'Partnerships and evaluation with productive and business sectors' },
        },
        {
          url: '/images/reuniones-autoridades/luis_canaco_ricardo_wilchis.png',
          position: 'center 28%',
          caption: { es: 'Mecanismos de sostenibilidad y gobernanza con cámaras de comercio', en: 'Sustainability and governance mechanisms with chambers of commerce' },
        },
        {
          url: '/images/reuniones-autoridades/luis_presidente_canacar.jpeg',
          position: 'center 26%',
          caption: { es: 'Mesas de diálogo sobre descarbonización y logística sostenible con CANACAR', en: 'Dialogue tables on decarbonization and sustainable logistics with CANACAR' },
        },
      ],
    },
    {
      id: '04',
      code: 'P-04',
      tag: {
        es: 'INTERVENCIÓN MUNICIPAL',
        en: 'MUNICIPAL INTERVENTION',
      },
      shortTitle: {
        es: 'Renovación Socioambiental',
        en: 'Socio-Environmental Renewal',
      },
      title: {
        es: 'Renovación Socioambiental y Resiliencia Comunitaria',
        en: 'Socio-Environmental Renewal & Community Resilience',
      },
      subtitle: {
        es: 'Restauración urbana · Agua y saneamiento · Espacios públicos · Educación',
        en: 'Urban restoration · Water and sanitation · Public spaces · Education',
      },
      metrics: [
        {
          val: '8',
          label: { es: 'propuestas municipales', en: 'municipal proposals' },
          note: { es: 'Iztapalapa · Álvaro Obregón · Ocoyoacac · Nicolás Romero · La Paz · El Oro · Tepic · Compostela', en: 'Iztapalapa · Álvaro Obregón · Ocoyoacac · Nicolás Romero · La Paz · El Oro · Tepic · Compostela' },
        },
        {
          val: '14',
          label: { es: 'barrancas y ríos considerados', en: 'ravines and rivers considered' },
          note: { es: 'Álvaro Obregón y CDMX', en: 'Álvaro Obregón and Mexico City' },
        },
        {
          val: '5',
          label: { es: 'sistemas piloto de aguas grises', en: 'pilot greywater systems' },
          note: { es: 'Meta en Ocoyoacac', en: 'Target in Ocoyoacac' },
        },
        {
          val: '300',
          label: { es: 'personas en capacitación', en: 'people in training' },
          note: { es: 'Meta en Ocoyoacac', en: 'Target in Ocoyoacac' },
        },
      ],
      desc: {
        es: 'Formulamos proyectos locales para recuperar espacios públicos y ecosistemas, mejorar la gestión del agua y desarrollar capacidades comunitarias frente a los desafíos ambientales y sociales de municipios urbanos y rurales.',
        en: 'We formulate local projects to recover public spaces and ecosystems, improve water management and build community capacities facing environmental and social challenges in urban and rural municipalities.',
      },
      challenge: {
        es: 'Contaminación de cuerpos de agua, deterioro de áreas verdes, degradación del suelo y desigualdad en el acceso a espacios públicos saludables y resilientes.',
        en: 'Water body pollution, deterioration of green areas, soil degradation and inequality in access to healthy and resilient public spaces.',
      },
      solution: {
        es: 'Infraestructura verde, restauración con especies nativas, saneamiento, educación ambiental y participación comunitaria mediante proyectos adaptados al contexto municipal.',
        en: 'Green infrastructure, restoration with native species, sanitation, environmental education and community participation through projects adapted to the municipal context.',
      },
      deliverables: [
        {
          es: 'Diagnósticos territoriales y mapas de intervención prioritaria.',
          en: 'Territorial diagnostics and priority intervention maps.',
        },
        {
          es: 'Planes piloto de restauración, saneamiento y capacitación.',
          en: 'Pilot plans for restoration, sanitation and training.',
        },
        {
          es: 'Metas e indicadores de seguimiento sujetos a implementación.',
          en: 'Monitoring targets and indicators subject to implementation.',
        },
      ],
      ods: ['4', '6', '11', '12', '13', '15'],
      closing: {
        title: {
          es: 'Soluciones locales diseñadas para responder a necesidades territoriales concretas.',
          en: 'Local solutions designed to respond to concrete territorial needs.',
        },
        text: {
          es: 'Explora las propuestas municipales y sus componentes técnicos.',
          en: 'Explore the municipal proposals and their technical components.',
        },
        primaryBtn: { es: 'VER PROPUESTAS', en: 'VIEW PROPOSALS' },
        primaryLink: '/lineas-estrategicas',
        secondaryBtn: { es: 'EXPLORAR TERRITORIOS', en: 'EXPLORE TERRITORIES' },
        secondaryLink: '/sedes',
        sustento: {
          es: 'Proyectos de Álvaro Obregón, Ocoyoacac, Iztapalapa, Nicolás Romero, La Paz, El Oro, Tepic y Compostela.',
          en: 'Projects in Álvaro Obregón, Ocoyoacac, Iztapalapa, Nicolás Romero, La Paz, El Oro, Tepic and Compostela.',
        },
      },
      photos: [
        {
          url: '/images/segunda-revision/pex_080815_030.jpg',
          position: 'center 55%',
          caption: { es: 'Restauración ecológica y resiliencia hídrica en el humedal del Parque Ecológico de Xochimilco', en: 'Ecological restoration and water resilience in the Xochimilco Ecological Park wetland' },
        },
        {
          url: '/images/reuniones-autoridades/luis_columba.png',
          position: 'center 28%',
          caption: { es: 'Articulación institucional con CORENA para la protección de suelos de conservación y recursos hídricos', en: 'Institutional coordination with CORENA for conservation land and water resources protection' },
        },
        {
          url: '/images/reuniones-autoridades/luis_dip_leticia.png',
          position: 'center 26%',
          caption: { es: 'Mesas de diálogo territorial y resiliencia comunitaria para proyectos municipales', en: 'Territorial dialogue and community resilience tables for municipal projects' },
        },
        {
          url: '/images/reuniones-autoridades/img-20261003-wa0001.jpg',
          position: 'center 30%',
          caption: { es: 'Intervención comunitaria y gestión de agendas socioambientales locales', en: 'Community intervention and local socio-environmental management' },
        },
      ],
    },
    {
      id: '05',
      code: 'P-05',
      tag: {
        es: 'COOPERACIÓN INTERNACIONAL',
        en: 'INTERNATIONAL COOPERATION',
      },
      shortTitle: {
        es: 'Cooperación México–Canadá',
        en: 'Mexico–Canada Cooperation',
      },
      title: {
        es: 'Cooperación México–Canadá',
        en: 'Mexico–Canada Cooperation',
      },
      subtitle: {
        es: 'Vinculación internacional · Restauración urbana · Intercambio técnico',
        en: 'International linkage · Urban restoration · Technical exchange',
      },
      metrics: [
        {
          val: '2',
          label: { es: 'países de referencia bilateral', en: 'bilateral reference countries' },
          note: { es: 'México y Canadá', en: 'Mexico and Canada' },
        },
        {
          val: '3',
          label: { es: 'ciudades de interlocución', en: 'cities of dialogue' },
          note: { es: 'Toronto, Ottawa y Montreal', en: 'Toronto, Ottawa and Montreal' },
        },
        {
          val: '4',
          label: { es: 'organizaciones en agenda de intercambio', en: 'organizations in exchange agenda' },
          note: { es: 'LEAF, TRCA, Trees for Life, Urban Forestry', en: 'LEAF, TRCA, Trees for Life, Urban Forestry' },
        },
      ],
      desc: {
        es: 'Fortalecemos la vinculación entre actores de México y Canadá para intercambiar prácticas de restauración urbana, conservación, educación ambiental y participación comunitaria que puedan adaptarse a distintos territorios.',
        en: 'We strengthen links between stakeholders in Mexico and Canada to exchange practices in urban restoration, conservation, environmental education and community participation adaptable to diverse territories.',
      },
      challenge: {
        es: 'La cooperación internacional requiere traducir experiencias y relaciones institucionales en iniciativas viables, compromisos claros y mecanismos de seguimiento.',
        en: 'International cooperation requires translating experiences and institutional relationships into viable initiatives, clear commitments and monitoring mechanisms.',
      },
      solution: {
        es: 'Encuentros técnicos, visitas de campo, intercambio de metodologías y articulación de oportunidades de cooperación entre organizaciones, autoridades y redes locales.',
        en: 'Technical meetings, field visits, methodology exchange and articulation of cooperation opportunities among organizations, authorities and local networks.',
      },
      deliverables: [
        {
          es: 'Relatorías de visita y aprendizajes técnicos documentados.',
          en: 'Visit reports and documented technical learnings.',
        },
        {
          es: 'Agenda de interlocución y posibles líneas de cooperación.',
          en: 'Dialogue agenda and potential cooperation lines.',
        },
        {
          es: 'Propuestas de seguimiento adaptables a proyectos territoriales.',
          en: 'Follow-up proposals adaptable to territorial projects.',
        },
      ],
      ods: ['11', '13', '15', '17'],
      closing: {
        title: {
          es: 'Cooperación internacional con aplicación territorial.',
          en: 'International cooperation with territorial application.',
        },
        text: {
          es: 'Explora los antecedentes de intercambio entre México y Canadá.',
          en: 'Explore the exchange background between Mexico and Canada.',
        },
        primaryBtn: { es: 'VER PRESENCIA GLOBAL', en: 'VIEW GLOBAL PRESENCE' },
        primaryLink: '/sedes',
        secondaryBtn: { es: 'CONOCER COOPERACIÓN', en: 'EXPLORE COOPERATION' },
        secondaryLink: '/contacto',
        sustento: {
          es: 'Informe institucional CGA, capítulos de Canadá y aliados institucionales; agenda de misión a Toronto, Ottawa y Montreal proporcionada anteriormente.',
          en: 'CGA Institutional Report, Canada and institutional allies chapters; Toronto, Ottawa and Montreal mission agenda.',
        },
      },
      photos: [
        {
          url: '/images/segunda-revision/vancouver.jpg',
          position: 'center 48%',
          caption: { es: 'Vínculos institucionales y gobernanza urbana sostenible en Vancouver, Columbia Británica', en: 'Institutional links and sustainable urban governance in Vancouver, British Columbia' },
        },
        {
          url: '/images/reuniones-autoridades/luis_embajada_mexcan.jpg',
          position: 'center 42%',
          caption: { es: 'Enlace bilateral y diplomacia ambiental en la Embajada de México en Canadá', en: 'Bilateral liaison and environmental diplomacy at the Mexican Embassy in Canada' },
        },
        {
          url: '/images/reuniones-autoridades/luis_consulado_montreal.jpg',
          position: 'center 42%',
          caption: { es: 'Misión técnica y cooperación institucional en el Consulado General de México en Montreal', en: 'Technical mission and institutional cooperation at the Consulate General of Mexico in Montreal' },
        },
        {
          url: '/images/reuniones-autoridades/luis_secretaria_medioambiente_montreal.jpg',
          position: 'center 38%',
          caption: { es: 'Intercambio de metodologías con autoridades ambientales en Montreal', en: 'Methodology exchange with environmental authorities in Montreal' },
        },
        {
          url: '/images/reuniones-autoridades/luis_cancham_comce.jpeg',
          position: 'center 32%',
          caption: { es: 'Alianzas bilaterales con CanCham y COMCE para la cooperación ambiental México–Canadá', en: 'Bilateral alliances with CanCham and COMCE for Mexico–Canada environmental cooperation' },
        },
      ],
    },
  ];

  const currentProject = projects[activeIndex];

  const handleNext = () => {
    setDirection(1);
    setActivePhotoIdx(0);
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActivePhotoIdx(0);
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleSelect = (idx) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActivePhotoIdx(0);
    setActiveIndex(idx);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  // Rotación automática suave de fotografías del proyecto
  useEffect(() => {
    if (!currentProject.photos || currentProject.photos.length <= 1) return;
    const interval = setInterval(() => {
      setActivePhotoIdx((prev) => (prev + 1) % currentProject.photos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [currentProject]);

  return (
    <div className="w-full min-h-screen bg-[#f5efe3] text-[#2d2618] font-sans flex flex-col justify-between selection:bg-[#4a5a22] selection:text-white">
      <div>
        {/* =================================================================
            HERO EDITORIAL
            ================================================================= */}
        <PageHero
          titleWhite={{ es: 'Programas y', en: 'Programs and' }}
          titleGreen={{ es: 'proyectos territoriales', en: 'territorial projects' }}
          description={{
            es: 'Desarrollamos propuestas, programas y estrategias que integran gobernanza ambiental, restauración ecológica, justicia social y cooperación institucional para contribuir a los Objetivos de Desarrollo Sostenible.',
            en: 'We develop proposals, programs and strategies that integrate environmental governance, ecological restoration, social justice and institutional cooperation to contribute to the Sustainable Development Goals.',
          }}
          bgImage="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600&h=900&fit=crop&auto=format"
        />

        {/* =================================================================
            CATÁLOGO INTERACTIVO CON SELECTOR HORIZONTAL Y PANTALLA VISUAL
            ================================================================= */}
        <section className="pt-16 sm:pt-20 pb-24 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto w-full">

          {/* Cabecera de la Sección Centrada */}
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#2d2618] font-light leading-[1.14]">
              {t({ es: 'Portafolio de iniciativas y', en: 'Portfolio of initiatives and' })}{' '}
              <span className="italic text-[#4a5a22] font-normal block sm:inline">
                {t({ es: 'agendas de desarrollo territorial.', en: 'territorial development agendas.' })}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5c523e] font-light leading-relaxed max-w-3xl mx-auto">
              {t({
                es: 'Desarrollamos propuestas, programas y estrategias que integran gobernanza ambiental, restauración ecológica, justicia social y cooperación institucional para contribuir a los Objetivos de Desarrollo Sostenible.',
                en: 'We develop proposals, programs and strategies that integrate environmental governance, ecological restoration, social justice and institutional cooperation to contribute to the Sustainable Development Goals.',
              })}
            </p>
          </div>

          {/* ─── 01. SELECTOR CON CINCO PESTAÑAS ─── */}
          <div className="mb-12 w-full pb-3 border-b border-[#d8ceb6]/70">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5 w-full">
              {projects.map((proj, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    className={`group relative text-left p-3.5 sm:p-4 rounded-2xl transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? 'border-[#334215] bg-[#eae4d2] text-[#2d2618] shadow-xs ring-1 ring-[#334215]/20'
                        : 'border-transparent text-[#7a6e58] hover:text-[#2d2618] hover:bg-[#eae4d2]/40 hover:border-[#d8ceb6]/50'
                    }`}
                  >
                    <span
                      className={`font-serif text-xs font-semibold tabular transition-colors block mb-1 ${
                        isActive ? 'text-[#334215]' : 'text-[#8c7e65] group-hover:text-[#4a5a22]'
                      }`}
                    >
                      {proj.id}
                    </span>
                    <span
                      className={`text-xs sm:text-[13px] transition-colors leading-snug block ${
                        isActive ? 'text-[#2d2618] font-semibold' : 'text-[#5c523e] font-normal group-hover:text-[#2d2618]'
                      }`}
                    >
                      {t(proj.shortTitle)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ─── FORMATO REVISTA CINEMATOGRÁFICA (FICHA TÉCNICA) ─── */}
          <div className="w-full">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={currentProject.id}
                custom={direction}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="w-full space-y-12"
              >
                {/* 02. FOTOGRAFÍA PANORÁMICA CON ETIQUETA, TÍTULO Y SUBTÍTULO */}
                <div className="relative rounded-3xl overflow-hidden border border-[#d8ceb6] shadow-xl min-h-[440px] sm:min-h-[500px] md:min-h-[540px] flex flex-col justify-end p-6 sm:p-10 md:p-12">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentProject.photos[activePhotoIdx].url}
                      src={currentProject.photos[activePhotoIdx].url}
                      alt={t(currentProject.title)}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{
                        objectPosition: currentProject.photos[activePhotoIdx]?.position || 'center 18%',
                      }}
                    />
                  </AnimatePresence>

                  {/* Degradado en la base para contraste */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(15,12,8,0.92) 0%, rgba(15,12,8,0.62) 34%, rgba(15,12,8,0.16) 58%, transparent 78%)',
                    }}
                  />

                  {/* Título y subtítulo sobre fotografía */}
                  <div className="relative z-10 space-y-3 max-w-4xl">
                    <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[50px] text-white font-normal leading-[1.08] drop-shadow-md">
                      {t(currentProject.title)}
                    </h3>

                    <p className="font-serif italic text-base sm:text-xl text-[#f0ead8] font-light max-w-3xl leading-snug drop-shadow-sm">
                      {t(currentProject.subtitle)}
                    </p>
                  </div>
                </div>

                {/* 03. CUATRO INDICADORES: NÚMERO, LEYENDA Y ACLARACIÓN */}
                <div className="py-8 sm:py-10 border-y border-[#d8ceb6] w-full">
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                      currentProject.metrics.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'
                    } gap-8`}
                  >
                    {currentProject.metrics.map((m, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#334215] tabular font-normal leading-none">
                          {m.val}
                        </div>
                        <div className="text-xs uppercase tracking-[0.14em] text-[#2d2618] font-semibold leading-snug pt-1">
                          {t(m.label)}
                        </div>
                        {m.note && (
                          <div className="text-xs text-[#7a6e58] font-light leading-snug">
                            {t(m.note)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CONTENIDO DEBAJO DE LA NUMERALIA · TRES COLUMNAS */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

                  {/* IZQUIERDA | PROPÓSITO (lg:col-span-5) */}
                  <div className="lg:col-span-5 space-y-4">
                    <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#4a5a22] block">
                      {t({ es: 'PROPÓSITO', en: 'PURPOSE' })}
                    </span>
                    <p className="font-serif text-xl sm:text-2xl text-[#2d2618] font-light leading-snug">
                      {t(currentProject.desc)}
                    </p>
                  </div>

                  {/* CENTRO | RETO + ENFOQUE DEL CGA (lg:col-span-4) */}
                  <div className="lg:col-span-4 space-y-6 lg:border-l lg:border-[#d8ceb6] lg:pl-10">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-700/80" />
                        <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#2d2618]">
                          {t({ es: 'RETO', en: 'CHALLENGE' })}
                        </span>
                      </div>
                      <p className="text-sm text-[#5c523e] font-light leading-relaxed">
                        {t(currentProject.challenge)}
                      </p>
                    </div>

                    <div className="space-y-2 pt-5 border-t border-[#d8ceb6]/60">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#4a5a22]" />
                        <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#4a5a22]">
                          {t({ es: 'ENFOQUE DEL CGA:', en: 'CGA APPROACH:' })}
                        </span>
                      </div>
                      <p className="text-sm text-[#5c523e] font-light leading-relaxed">
                        {t(currentProject.solution)}
                      </p>
                    </div>
                  </div>

                  {/* DERECHA | ENTREGABLES (lg:col-span-3) */}
                  <div className="lg:col-span-3 space-y-4 lg:border-l lg:border-[#d8ceb6] lg:pl-8">
                    <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#4a5a22] block">
                      {t({ es: 'ENTREGABLES', en: 'DELIVERABLES' })}
                    </span>
                    <ol className="space-y-4 divide-y divide-[#d8ceb6]/60">
                      {currentProject.deliverables.map((d, i) => (
                        <li key={i} className={`flex items-start gap-3 ${i > 0 ? 'pt-4' : ''}`}>
                          <span className="shrink-0 font-serif text-sm font-semibold tabular text-[#4a5a22]">
                            {String(i + 1).padStart(2, '0')}.
                          </span>
                          <span className="text-xs text-[#5c523e] font-light leading-relaxed">
                            {t(d)}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                </div>

                {/* FRANJA ODS */}
                <div className="pt-6 border-t border-[#d8ceb6] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#5c523e] w-full">
                  <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#4a5a22] shrink-0">
                    {t({ es: 'FRANJA ODS', en: 'SDG ALIGNMENT' })}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    {currentProject.ods.map((o, idx) => (
                      <React.Fragment key={idx}>
                        <span className="font-sans font-semibold text-[#2d2618]">
                          {o}
                        </span>
                        {idx < currentProject.ods.length - 1 && (
                          <span className="text-[#a89d84] font-light select-none">&middot;</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* RECUADRO DE CIERRE INFERIOR */}
                {currentProject.closing && (
                  <div className="mt-12 p-8 sm:p-12 rounded-3xl bg-[#2d2618] text-[#f5efe3] space-y-6 shadow-xl">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="space-y-2 max-w-2xl text-center md:text-left">
                        <h3 className="font-serif text-2xl sm:text-3xl font-light leading-snug">
                          {t(currentProject.closing.title)}
                        </h3>
                        <p className="text-sm text-[#d8d2c2]/85 font-light leading-relaxed">
                          {t(currentProject.closing.text)}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
                        <Link
                          to={currentProject.closing.primaryLink}
                          className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#4a5a22] hover:bg-[#5a6b2a] text-[#f5efe3] font-sans font-semibold text-xs tracking-wider uppercase transition-all shadow-md text-center flex items-center justify-center gap-2"
                        >
                          <span>{t(currentProject.closing.primaryBtn)}</span>
                          <span className="text-sm">&rarr;</span>
                        </Link>
                        <Link
                          to={currentProject.closing.secondaryLink}
                          className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#f5efe3] font-sans font-semibold text-xs tracking-wider uppercase transition-all border border-white/20 text-center"
                        >
                          <span>{t(currentProject.closing.secondaryBtn)}</span>
                        </Link>
                      </div>
                    </div>

                    {(currentProject.closing.validationNote || currentProject.closing.sustento) && (
                      <div className="pt-5 border-t border-white/15 space-y-1.5 text-[11px] text-[#d8d2c2]/75 font-light">
                        {currentProject.closing.validationNote && (
                          <p>
                            <span className="font-semibold text-[#c5d68d] uppercase tracking-wider mr-1.5">
                              {t({ es: 'Nota de validación editorial:', en: 'Editorial validation note:' })}
                            </span>
                            {t(currentProject.closing.validationNote)}
                          </p>
                        )}
                        {currentProject.closing.sustento && (
                          <p>
                            <span className="font-semibold text-[#c5d68d] uppercase tracking-wider mr-1.5">
                              {t({ es: 'Sustento:', en: 'Evidence:' })}
                            </span>
                            {t(currentProject.closing.sustento)}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </motion.article>
            </AnimatePresence>
          </div>

        </section>
      </div>

      <FooterNav />
    </div>
  );
}
