// Source: docs/cv*.tex (last updated November 2026). Every text has one version per language
// (en, es, fr, zh); Spanish and French use gender-neutral wording.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/config';
import { formatPeriod, type Period } from '../i18n/format';
import eoi from '../assets/logos/eoi.png';
import etsi from '../assets/logos/etsi-informatica.png';
import google from '../assets/logos/google.png';
import ministerio from '../assets/logos/ministerio.png';
import nics from '../assets/logos/nics.png';
import softproject from '../assets/logos/softproject.png';
import uma from '../assets/logos/uma.png';
import waikato from '../assets/logos/waikato.png';

/** A text in every language. */
type T = Record<Lang, string>;

export interface Logo {
  src: ImageMetadata;
  alt: string;
}

const logos = {
  eoi: { src: eoi, alt: 'EOI' },
  etsi: { src: etsi, alt: 'ETSI Informática, University of Málaga' },
  google: { src: google, alt: 'Google' },
  ministerio: { src: ministerio, alt: 'Spanish Ministry of Science, Innovation and Universities' },
  nics: { src: nics, alt: 'NICS Lab' },
  softproject: { src: softproject, alt: 'SoftProject' },
  uma: { src: uma, alt: 'University of Málaga' },
  waikato: { src: waikato, alt: 'University of Waikato' },
} satisfies Record<string, Logo>;

/** Month the CV (web and PDF) was last updated. */
export const cvUpdated = '2026-11';

// ------------------------------------------------------------------ shared names

const place = {
  malaga: { en: 'Málaga, Spain', es: 'Málaga, España', fr: 'Malaga, Espagne', zh: '西班牙马拉加' },
  madrid: { en: 'Madrid, Spain', es: 'Madrid, España', fr: 'Madrid, Espagne', zh: '西班牙马德里' },
  hamilton: { en: 'Hamilton, New Zealand', es: 'Hamilton, Nueva Zelanda', fr: 'Hamilton, Nouvelle-Zélande', zh: '新西兰汉密尔顿' },
  spain: { en: 'Spain', es: 'España', fr: 'Espagne', zh: '西班牙' },
} satisfies Record<string, T>;

const uni: T = { en: 'University of Málaga', es: 'Universidad de Málaga', fr: 'Université de Malaga', zh: '马拉加大学' };
const dept: T = {
  en: 'Dept. of Languages and Computer Science',
  es: 'Dpto. de Lenguajes y Ciencias de la Computación',
  fr: 'Département de Langages et Sciences de l’informatique',
  zh: '语言与计算机科学系',
};
const school: T = {
  en: 'School of Computer Engineering, University of Málaga',
  es: 'ETSI Informática, Universidad de Málaga',
  fr: 'École d’ingénieurs en informatique (ETSI Informática), Université de Malaga',
  zh: '马拉加大学计算机工程学院',
};
const ministry: T = {
  en: 'Spanish Ministry of Science, Innovation and Universities',
  es: 'Ministerio de Ciencia, Innovación y Universidades',
  fr: 'Ministère espagnol de la Science, de l’Innovation et des Universités',
  zh: '西班牙科学、创新与大学部',
};

// ------------------------------------------------------------------ profile

export const researchProfile: T = {
  en: 'PhD student and FPU predoctoral researcher at the University of Málaga (NICS Lab). My research lies at the intersection of Artificial Intelligence and Cybersecurity, with emphasis on concept-drift detection and adaptation in AI-driven threat detection systems; multimodal malware classification and attribution through static, dynamic and visual feature fusion; generative models (GANs and LLMs) for adversarial robustness of intrusion detection and for adaptive cyber deception; and LLM agents for automated threat intelligence. My goal is to build robust, verifiable and maintainable AI defenses against advanced cyber threats.',
  es: 'Estudiante de doctorado con contrato predoctoral FPU en la Universidad de Málaga (NICS Lab). Mi investigación se sitúa en la intersección entre la inteligencia artificial y la ciberseguridad, con especial atención a la detección y adaptación al concept drift en sistemas de detección de amenazas basados en IA; la clasificación y atribución multimodal de malware mediante la fusión de características estáticas, dinámicas y visuales; los modelos generativos (GAN y LLM) para la robustez adversarial de la detección de intrusiones y para el ciberengaño adaptativo; y los agentes LLM para la inteligencia de amenazas automatizada. Mi objetivo es construir defensas basadas en IA robustas, verificables y mantenibles frente a ciberamenazas avanzadas.',
  fr: 'Doctorat en cours à l’Université de Malaga (NICS Lab), dans le cadre d’un contrat prédoctoral FPU. Mes recherches se situent à l’intersection de l’intelligence artificielle et de la cybersécurité, avec un accent sur la détection et l’adaptation à la dérive conceptuelle dans les systèmes de détection de menaces fondés sur l’IA ; la classification et l’attribution multimodales de logiciels malveillants par fusion de caractéristiques statiques, dynamiques et visuelles ; les modèles génératifs (GAN et LLM) pour la robustesse adversariale de la détection d’intrusions et pour la cyberdéception adaptative ; et les agents LLM pour le renseignement automatisé sur les menaces. Mon objectif est de concevoir des défenses fondées sur l’IA robustes, vérifiables et maintenables face aux cybermenaces avancées.',
  zh: '马拉加大学（NICS 实验室）博士研究生、FPU 博士前研究员。我的研究处于人工智能与网络安全的交叉领域，重点包括：基于人工智能的威胁检测系统中的概念漂移检测与自适应；融合静态、动态与可视化特征的多模态恶意软件分类与溯源；利用生成式模型（GAN 与大语言模型）提升入侵检测的对抗鲁棒性并实现自适应网络欺骗；以及面向自动化威胁情报的大语言模型智能体。我的目标是构建稳健、可验证且易于维护的人工智能防御体系，以应对高级网络威胁。',
};

export const researchInterests: T[] = [
  { en: 'Concept drift', es: 'Concept drift', fr: 'Dérive conceptuelle', zh: '概念漂移' },
  { en: 'Intrusion detection', es: 'Detección de intrusiones', fr: 'Détection d’intrusions', zh: '入侵检测' },
  { en: 'Malware attribution', es: 'Atribución de malware', fr: 'Attribution de malwares', zh: '恶意软件溯源' },
  { en: 'GANs', es: 'GAN', fr: 'GAN', zh: '生成对抗网络' },
  { en: 'LLM agents', es: 'Agentes LLM', fr: 'Agents LLM', zh: '大语言模型智能体' },
  { en: 'Cyber deception', es: 'Ciberengaño', fr: 'Cyberdéception', zh: '网络欺骗' },
];

// ------------------------------------------------------------------ timelines

interface Entry {
  period: Period;
  role: T;
  where: T;
  location?: T;
  summary?: T;
  bullets?: T[];
  logo?: Logo;
}

/** A timeline entry in one language, ready to render. */
export interface TimelineEntry {
  period: string;
  role: string;
  where: string;
  location?: string;
  summary?: string;
  bullets?: string[];
  logo?: Logo;
}

const education: Entry[] = [
  {
    period: ['2024-09', 'present'],
    role: {
      en: 'PhD in Information Technologies',
      es: 'Doctorado en Tecnologías Informáticas',
      fr: 'Doctorat en technologies de l’information',
      zh: '信息技术博士',
    },
    logo: logos.nics,
    where: {
      en: 'University of Málaga — NICS Lab',
      es: 'Universidad de Málaga — NICS Lab',
      fr: 'Université de Malaga — NICS Lab',
      zh: '马拉加大学 — NICS 实验室',
    },
    location: place.malaga,
    bullets: [
      {
        en: 'Research focus: AI-based malware analysis and attribution, GAN-driven proactive defense, concept-drift adaptation and threat intelligence.',
        es: 'Líneas de investigación: análisis y atribución de malware basados en IA, defensa proactiva con GAN, adaptación al concept drift e inteligencia de amenazas.',
        fr: 'Axes de recherche : analyse et attribution de logiciels malveillants fondées sur l’IA, défense proactive à base de GAN, adaptation à la dérive conceptuelle et renseignement sur les menaces.',
        zh: '研究方向：基于人工智能的恶意软件分析与溯源、基于 GAN 的主动防御、概念漂移自适应以及威胁情报。',
      },
      {
        en: 'Supervisors: Dr. Carmen Fernández-Gago and Dr. Jose A. Onieva.',
        es: 'Dirección de la tesis: Carmen Fernández-Gago y Jose A. Onieva.',
        fr: 'Direction de thèse : Dr Carmen Fernández-Gago et Dr Jose A. Onieva.',
        zh: '导师：Carmen Fernández-Gago 博士、Jose A. Onieva 博士。',
      },
      {
        en: 'Funded by an FPU predoctoral contract (Spanish Ministry of Science, Innovation and Universities).',
        es: 'Financiado con un contrato predoctoral FPU (Ministerio de Ciencia, Innovación y Universidades).',
        fr: 'Financement : contrat prédoctoral FPU (ministère espagnol de la Science, de l’Innovation et des Universités).',
        zh: '由西班牙科学、创新与大学部 FPU 博士前研究合同资助。',
      },
    ],
  },
  {
    period: ['2023-10', '2024-10'],
    role: {
      en: "Master's in Big Data and Business Analytics",
      es: 'Máster en Big Data y Business Analytics',
      fr: 'Master en Big Data et Business Analytics',
      zh: '大数据与商业分析硕士',
    },
    logo: logos.eoi,
    where: {
      en: 'School of Industrial Organisation (EOI)',
      es: 'Escuela de Organización Industrial (EOI)',
      fr: 'École d’organisation industrielle (EOI)',
      zh: '西班牙工业组织学院（EOI）',
    },
    location: place.madrid,
    summary: {
      en: 'Data-driven strategy, Business Intelligence, Big Data technologies and advanced analytics.',
      es: 'Estrategia basada en datos, Business Intelligence, tecnologías Big Data y analítica avanzada.',
      fr: 'Stratégie fondée sur les données, informatique décisionnelle, technologies Big Data et analytique avancée.',
      zh: '数据驱动战略、商业智能、大数据技术与高级分析。',
    },
  },
  {
    period: ['2022-07', '2024-06'],
    role: {
      en: 'M.Sc. in Computer Engineering — Cybersecurity',
      es: 'Máster en Ingeniería Informática — Ciberseguridad',
      fr: 'Master en ingénierie informatique — Cybersécurité',
      zh: '计算机工程硕士（网络安全方向）',
    },
    logo: logos.etsi,
    where: uni,
    location: place.malaga,
    bullets: [
      {
        en: 'GPA 9.56 / 10. 5 courses with Distinction (22.5 ECTS). Ranked 1st in cohort (Extraordinary Graduation Award).',
        es: 'Nota media 9,56 / 10. 5 matrículas de honor (22,5 ECTS). Número 1 de la promoción (Premio Extraordinario Fin de Estudios).',
        fr: 'Moyenne 9,56 / 10. 5 matières avec la mention « Matrícula de Honor » (22,5 ECTS). Major de promotion (prix extraordinaire de fin d’études).',
        zh: '平均成绩 9.56 / 10；5 门课程获最高荣誉评级（22.5 ECTS）；年级排名第一（获杰出毕业奖）。',
      },
      {
        en: 'Thesis: Dynamic Risk Management and Resilience in Industrial Environments using Artificial Intelligence — 10/10, Outstanding Thesis Award.',
        es: 'Trabajo Fin de Máster: Gestión dinámica de riesgos y resiliencia en entornos industriales mediante inteligencia artificial — 10/10, premio al TFM destacado.',
        fr: 'Mémoire : Gestion dynamique des risques et résilience des environnements industriels grâce à l’intelligence artificielle — 10/10, prix du meilleur mémoire.',
        zh: '硕士论文：基于人工智能的工业环境动态风险管理与韧性 — 10/10，获优秀论文奖。',
      },
    ],
  },
  {
    period: ['2018-07', '2022-07'],
    role: {
      en: 'B.Sc. in Computer Engineering — Information Technologies',
      es: 'Grado en Ingeniería Informática — Tecnologías de la Información',
      fr: 'Licence en ingénierie informatique — Technologies de l’information',
      zh: '计算机工程学士（信息技术方向）',
    },
    logo: logos.etsi,
    where: uni,
    location: place.malaga,
    bullets: [
      {
        en: 'GPA 9.29 / 10. 22 courses with Distinction (138 ECTS). Ranked 1st in cohort (Extraordinary Graduation Award).',
        es: 'Nota media 9,29 / 10. 22 matrículas de honor (138 ECTS). Número 1 de la promoción (Premio Extraordinario Fin de Estudios).',
        fr: 'Moyenne 9,29 / 10. 22 matières avec la mention « Matrícula de Honor » (138 ECTS). Major de promotion (prix extraordinaire de fin d’études).',
        zh: '平均成绩 9.29 / 10；22 门课程获最高荣誉评级（138 ECTS）；年级排名第一（获杰出毕业奖）。',
      },
      {
        en: 'Thesis: Traceability of Control Actions in EV Charging Stations via Mobile App and Blockchain — 10/10 (Distinction), Outstanding Thesis Award.',
        es: 'Trabajo Fin de Grado: Trazabilidad de acciones de control en estaciones de carga de vehículos eléctricos mediante app móvil y blockchain — 10/10 (matrícula de honor), premio al TFG destacado.',
        fr: 'Mémoire de licence : Traçabilité des actions de contrôle dans les bornes de recharge pour véhicules électriques via une application mobile et la blockchain — 10/10 (mention « Matrícula de Honor »), prix du meilleur mémoire.',
        zh: '本科论文：基于移动应用与区块链的电动汽车充电站控制操作可追溯性 — 10/10（最高荣誉），获优秀论文奖。',
      },
    ],
  },
];

const researchExperience: Entry[] = [
  {
    period: 'current',
    role: {
      en: 'FPU Predoctoral Researcher',
      es: 'Personal investigador predoctoral FPU',
      fr: 'Contrat de recherche prédoctoral FPU',
      zh: 'FPU 博士前研究员',
    },
    logo: logos.uma,
    where: {
      en: `University of Málaga — NICS Lab, ${dept.en}`,
      es: `Universidad de Málaga — NICS Lab, ${dept.es}`,
      fr: `Université de Malaga — NICS Lab, ${dept.fr}`,
      zh: '马拉加大学 — NICS 实验室，语言与计算机科学系',
    },
    location: place.malaga,
    summary: {
      en: 'PhD research on AI for cybersecurity under a predoctoral FPU contract (Spanish Ministry of Science, Innovation and Universities).',
      es: 'Investigación doctoral en IA para la ciberseguridad con un contrato predoctoral FPU (Ministerio de Ciencia, Innovación y Universidades).',
      fr: 'Recherche doctorale sur l’IA pour la cybersécurité dans le cadre d’un contrat prédoctoral FPU (ministère espagnol de la Science, de l’Innovation et des Universités).',
      zh: '在西班牙科学、创新与大学部 FPU 博士前研究合同资助下，开展面向网络安全的人工智能博士研究。',
    },
  },
  {
    period: ['2026-02', '2026-04'],
    role: { en: 'Visiting Researcher', es: 'Estancia de investigación', fr: 'Séjour de recherche', zh: '访问研究员' },
    logo: logos.waikato,
    where: {
      en: 'University of Waikato — Te Ipu o Te Mahara (Artificial Intelligence Institute)',
      es: 'Universidad de Waikato — Te Ipu o Te Mahara (Instituto de Inteligencia Artificial)',
      fr: 'Université de Waikato — Te Ipu o Te Mahara (Institut d’intelligence artificielle)',
      zh: '怀卡托大学 — Te Ipu o Te Mahara（人工智能研究所）',
    },
    location: place.hamilton,
    summary: {
      en: "International research stay on AI security and intelligent systems at one of New Zealand's leading AI research centres.",
      es: 'Estancia internacional de investigación sobre seguridad de la IA y sistemas inteligentes en uno de los principales centros de investigación en IA de Nueva Zelanda.',
      fr: 'Séjour de recherche international sur la sécurité de l’IA et les systèmes intelligents dans l’un des principaux centres de recherche en IA de Nouvelle-Zélande.',
      zh: '在新西兰领先的人工智能研究中心之一，开展关于人工智能安全与智能系统的国际研究访问。',
    },
  },
  {
    period: ['2024-04', 'present'],
    role: {
      en: 'R&D Engineer / Researcher',
      es: 'Personal de I+D / investigación',
      fr: 'Ingénierie R&D / recherche',
      zh: '研发工程师 / 研究员',
    },
    logo: logos.nics,
    where: {
      en: 'University of Málaga — NICS Lab (Network, Information and Computer Security)',
      es: 'Universidad de Málaga — NICS Lab (Network, Information and Computer Security)',
      fr: 'Université de Malaga — NICS Lab (Network, Information and Computer Security)',
      zh: '马拉加大学 — NICS 实验室（网络、信息与计算机安全）',
    },
    location: place.malaga,
    bullets: [
      {
        en: 'Lead research on intelligent threat detection, proactive defense, honeypots, and AI-based malware classification and attribution.',
        es: 'Dirección de líneas de investigación en detección inteligente de amenazas, defensa proactiva, honeypots y clasificación y atribución de malware basadas en IA.',
        fr: 'Pilotage de travaux de recherche sur la détection intelligente des menaces, la défense proactive, les honeypots ainsi que la classification et l’attribution de logiciels malveillants fondées sur l’IA.',
        zh: '主导智能威胁检测、主动防御、蜜罐以及基于人工智能的恶意软件分类与溯源等方向的研究。',
      },
      {
        en: 'Contributing to a national public collaboration project with INCIBE (Spanish National Cybersecurity Institute).',
        es: 'Participación en un proyecto nacional de colaboración pública con el INCIBE (Instituto Nacional de Ciberseguridad).',
        fr: 'Participation à un projet national de collaboration publique avec l’INCIBE (Institut national de cybersécurité espagnol).',
        zh: '参与与西班牙国家网络安全研究所（INCIBE）合作的国家级公共合作项目。',
      },
    ],
  },
  {
    period: ['2022-03', '2023-10'],
    role: {
      en: 'Research & Technical Assistant',
      es: 'Personal técnico de apoyo a la investigación',
      fr: 'Appui technique à la recherche',
      zh: '科研与技术助理',
    },
    logo: logos.uma,
    where: {
      en: `University of Málaga — ${dept.en}`,
      es: `Universidad de Málaga — ${dept.es}`,
      fr: `Université de Malaga — ${dept.fr}`,
      zh: '马拉加大学 — 语言与计算机科学系',
    },
    location: place.malaga,
    bullets: [
      {
        en: 'Built a private web area and multilingual editors (Django, MySQL, Linux) for the INMOCOR macrocorpus research project.',
        es: 'Desarrollo de un área web privada y de editores multilingües (Django, MySQL, Linux) para el proyecto de investigación del macrocorpus INMOCOR.',
        fr: 'Développement d’un espace web privé et d’éditeurs multilingues (Django, MySQL, Linux) pour le projet de recherche sur le macrocorpus INMOCOR.',
        zh: '为 INMOCOR 宏语料库科研项目开发私有网站区域与多语言编辑器（Django、MySQL、Linux）。',
      },
      {
        en: 'Engineered a Java/Spring web application and MLP-regression visualisation tools.',
        es: 'Desarrollo de una aplicación web en Java/Spring y de herramientas de visualización de regresión con MLP.',
        fr: 'Conception d’une application web Java/Spring et d’outils de visualisation de régression par MLP.',
        zh: '开发 Java/Spring Web 应用及 MLP 回归可视化工具。',
      },
    ],
  },
];

const industryExperience: Entry[] = [
  {
    period: ['2023-01', '2024-01'],
    role: {
      en: 'Junior Integration Engineer',
      es: 'Ingeniería de integración (júnior)',
      fr: 'Ingénierie d’intégration (poste junior)',
      zh: '初级集成工程师',
    },
    logo: logos.softproject,
    where: { en: 'SoftProject Ibérica S.L.', es: 'SoftProject Ibérica S.L.', fr: 'SoftProject Ibérica S.L.', zh: 'SoftProject Ibérica S.L.' },
    location: place.malaga,
    bullets: [
      {
        en: 'Maintained and deployed applications on Windows and Linux for international enterprise clients.',
        es: 'Mantenimiento y despliegue de aplicaciones en Windows y Linux para clientes empresariales internacionales.',
        fr: 'Maintenance et déploiement d’applications sous Windows et Linux pour des entreprises clientes internationales.',
        zh: '为国际企业客户在 Windows 与 Linux 平台上维护和部署应用。',
      },
      {
        en: 'Developed demo web applications in CI/CD DevOps environments (XML/XSLT, JavaScript, SQL, JEE).',
        es: 'Desarrollo de aplicaciones web de demostración en entornos DevOps con CI/CD (XML/XSLT, JavaScript, SQL, JEE).',
        fr: 'Développement d’applications web de démonstration dans des environnements DevOps CI/CD (XML/XSLT, JavaScript, SQL, JEE).',
        zh: '在 CI/CD DevOps 环境中开发演示 Web 应用（XML/XSLT、JavaScript、SQL、JEE）。',
      },
    ],
  },
];

const awards: Entry[] = [
  {
    period: 'current',
    role: {
      en: 'FPU Predoctoral Fellowship (Formación de Profesorado Universitario)',
      es: 'Contrato predoctoral FPU (Formación de Profesorado Universitario)',
      fr: 'Contrat prédoctoral FPU (Formación de Profesorado Universitario)',
      zh: 'FPU 博士前研究资助（Formación de Profesorado Universitario）',
    },
    logo: logos.ministerio,
    where: ministry,
    location: place.spain,
    summary: {
      en: 'Highly competitive national doctoral contract. Host: Dept. of Languages and Computer Science, ETSI Informática, University of Málaga.',
      es: 'Contrato doctoral nacional altamente competitivo. Centro de acogida: Dpto. de Lenguajes y Ciencias de la Computación, ETSI Informática, Universidad de Málaga.',
      fr: 'Contrat doctoral national très compétitif. Accueil : Département de Langages et Sciences de l’informatique, ETSI Informática, Université de Malaga.',
      zh: '竞争激烈的国家级博士研究合同。依托单位：马拉加大学计算机工程学院语言与计算机科学系。',
    },
  },
  {
    period: '2026-08',
    role: {
      en: 'Awarded Project — Chair of Cybersecurity, University of Málaga & Google (VirusTotal)',
      es: 'Proyecto premiado — Cátedra de Ciberseguridad Universidad de Málaga y Google (VirusTotal)',
      fr: 'Projet lauréat — Chaire de cybersécurité Université de Malaga et Google (VirusTotal)',
      zh: '获奖项目 — 马拉加大学–谷歌（VirusTotal）网络安全讲席',
    },
    logo: logos.google,
    where: {
      en: 'Competitive call of the UMA–Google Cybersecurity Chair',
      es: 'Convocatoria competitiva de la Cátedra de Ciberseguridad UMA–Google',
      fr: 'Appel à projets compétitif de la Chaire de cybersécurité UMA–Google',
      zh: 'UMA–谷歌网络安全讲席竞争性项目征集',
    },
    location: place.malaga,
    summary: {
      en: 'Project AgentAPT: an LLM agent with tool calling that interrogates Google Threat Intelligence / VirusTotal sandboxes to attribute malware samples to APT groups. Presented with the other awarded projects at the Google Safety Engineering Center (GSEC) Málaga, Sep. 2026.',
      es: 'Proyecto AgentAPT: un agente LLM con llamada a herramientas que consulta los sandboxes de Google Threat Intelligence / VirusTotal para atribuir muestras de malware a grupos APT. Presentado junto al resto de proyectos premiados en el Google Safety Engineering Center (GSEC) de Málaga, sept. 2026.',
      fr: 'Projet AgentAPT : un agent LLM avec appel d’outils qui interroge les sandboxes de Google Threat Intelligence / VirusTotal pour attribuer des échantillons de logiciels malveillants à des groupes APT. Présenté avec les autres projets lauréats au Google Safety Engineering Center (GSEC) de Malaga, sept. 2026.',
      zh: 'AgentAPT 项目：一个具备工具调用能力的大语言模型智能体，通过查询 Google Threat Intelligence / VirusTotal 沙箱，将恶意软件样本归因到 APT 组织。2026 年 9 月与其他获奖项目一同在马拉加谷歌安全工程中心（GSEC）展示。',
    },
  },
  {
    period: ['2022', '2024'],
    role: {
      en: 'Extraordinary Graduation Award (Valedictorian)',
      es: 'Premio Extraordinario Fin de Estudios (número 1 de la promoción)',
      fr: 'Prix extraordinaire de fin d’études (major de promotion)',
      zh: '杰出毕业奖（年级第一）',
    },
    logo: logos.etsi,
    where: school,
    location: place.malaga,
    summary: {
      en: 'Highest academic record (ranked 1st) of the M.Sc. in Computer Engineering cohort.',
      es: 'Mejor expediente académico (número 1) de la promoción del Máster en Ingeniería Informática.',
      fr: 'Meilleur dossier académique (premier rang) de la promotion du master en ingénierie informatique.',
      zh: '计算机工程硕士同届学业成绩第一。',
    },
  },
  {
    period: ['2018', '2022'],
    role: {
      en: 'Extraordinary Graduation Award (Valedictorian) & Outstanding Thesis Award',
      es: 'Premio Extraordinario Fin de Estudios (número 1 de la promoción) y premio al TFG destacado',
      fr: 'Prix extraordinaire de fin d’études (major de promotion) et prix du meilleur mémoire',
      zh: '杰出毕业奖（年级第一）及优秀论文奖',
    },
    logo: logos.etsi,
    where: school,
    location: place.malaga,
    summary: {
      en: 'Highest academic record (ranked 1st) of the B.Sc. in Computer Engineering cohort.',
      es: 'Mejor expediente académico (número 1) de la promoción del Grado en Ingeniería Informática.',
      fr: 'Meilleur dossier académique (premier rang) de la promotion de la licence en ingénierie informatique.',
      zh: '计算机工程本科同届学业成绩第一。',
    },
  },
  {
    period: ['2018', '2022'],
    role: {
      en: 'Best Final Degree Project Award (2nd edition)',
      es: 'Premio al Mejor Trabajo Fin de Estudios (2.ª edición)',
      fr: 'Prix du meilleur projet de fin d’études (2e édition)',
      zh: '最佳毕业设计奖（第二届）',
    },
    logo: logos.uma,
    where: {
      en: 'Chair of Commerce and Digital Transformation, University of Málaga',
      es: 'Cátedra de Comercio y Transformación Digital, Universidad de Málaga',
      fr: 'Chaire de commerce et de transformation numérique, Université de Malaga',
      zh: '马拉加大学商业与数字化转型讲席',
    },
    location: place.malaga,
    summary: {
      en: "Recognises the best Bachelor's/Master's projects in digital transformation and consumer behaviour.",
      es: 'Reconoce los mejores TFG y TFM en transformación digital y comportamiento del consumidor.',
      fr: 'Récompense les meilleurs projets de fin d’études de licence et de master en transformation numérique et comportement du consommateur.',
      zh: '表彰数字化转型与消费者行为领域最优秀的本科及硕士毕业设计。',
    },
  },
];

const teaching: Entry[] = [
  {
    period: '2027',
    role: {
      en: 'Invited Seminars — AIR Academy, AIR-Andalusia EDIH',
      es: 'Seminarios invitados — AIR Academy, EDIH AIR-Andalusia',
      fr: 'Séminaires invités — AIR Academy, EDIH AIR-Andalusia',
      zh: '特邀研讨课 — AIR Academy（AIR-Andalusia EDIH）',
    },
    where: {
      en: 'European Digital Innovation Hub on AI & Robotics (University of Málaga)',
      es: 'Centro Europeo de Innovación Digital en IA y Robótica (Universidad de Málaga)',
      fr: 'Pôle européen d’innovation numérique en IA et robotique (Université de Malaga)',
      zh: '欧洲人工智能与机器人数字创新中心（马拉加大学）',
    },
    location: place.malaga,
    bullets: [
      {
        en: 'AI integration for anomaly detection (2 h, co-delivered) — scheduled Apr. 2027.',
        es: 'Integración de IA para la detección de anomalías (2 h, impartido conjuntamente) — previsto para abril de 2027.',
        fr: 'Intégration de l’IA pour la détection d’anomalies (2 h, en co-animation) — prévu en avril 2027.',
        zh: '人工智能在异常检测中的应用（2 小时，联合讲授）— 计划于 2027 年 4 月。',
      },
      {
        en: 'AI integration for malware analysis (2 h) — scheduled Sep. 2027.',
        es: 'Integración de IA para el análisis de malware (2 h) — previsto para septiembre de 2027.',
        fr: 'Intégration de l’IA pour l’analyse de logiciels malveillants (2 h) — prévu en septembre 2027.',
        zh: '人工智能在恶意软件分析中的应用（2 小时）— 计划于 2027 年 9 月。',
      },
    ],
  },
];

const languages: { name: T; level: T }[] = [
  {
    name: { en: 'Spanish', es: 'Español', fr: 'Espagnol', zh: '西班牙语' },
    level: { en: 'Native', es: 'Nativo', fr: 'Langue maternelle', zh: '母语' },
  },
  {
    name: { en: 'English', es: 'Inglés', fr: 'Anglais', zh: '英语' },
    level: {
      en: 'C2 — Cambridge Proficiency (score 207)',
      es: 'C2 — Cambridge Proficiency (puntuación 207)',
      fr: 'C2 — Cambridge Proficiency (score 207)',
      zh: 'C2 — 剑桥英语熟练级（207 分）',
    },
  },
  {
    name: { en: 'French', es: 'Francés', fr: 'Français', zh: '法语' },
    level: { en: 'B1', es: 'B1', fr: 'B1', zh: 'B1' },
  },
  {
    name: { en: 'Chinese', es: 'Chino', fr: 'Chinois', zh: '中文' },
    level: { en: 'A1', es: 'A1', fr: 'A1', zh: 'A1' },
  },
];

// ------------------------------------------------------------------ per language

const localize = (entries: Entry[], lang: Lang): TimelineEntry[] =>
  entries.map((e) => ({
    period: formatPeriod(e.period, lang),
    role: e.role[lang],
    where: e.where[lang],
    location: e.location?.[lang],
    summary: e.summary?.[lang],
    bullets: e.bullets?.map((b) => b[lang]),
    logo: e.logo,
  }));

/** The whole CV in one language. */
export function getCv(lang: Lang) {
  return {
    researchProfile: researchProfile[lang],
    researchInterests: researchInterests.map((i) => i[lang]),
    education: localize(education, lang),
    researchExperience: localize(researchExperience, lang),
    industryExperience: localize(industryExperience, lang),
    awards: localize(awards, lang),
    teaching: localize(teaching, lang),
    languages: languages.map((l) => ({ name: l.name[lang], level: l.level[lang] })),
  };
}
