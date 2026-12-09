import type {
  Stat,
  Experience,
  Project,
  SkillCategory,
  Education,
  Certification,
  Language,
  Passion,
  SocialLink,
} from '../types/portfolio'

export const marqueeItems = [
  'GenAI',
  'MLOps',
  'Multi-Agent',
  'AWS Bedrock',
  'Databricks',
  'Terraform',
]

export const stats: Stat[] = [
  { value: '5+', countTo: 5, suffix: '+', label: "Années d'expérience" },
  { value: '8', countTo: 8, suffix: '', label: 'Entreprises accompagnées' },
  { value: '∞', countTo: null, suffix: '', label: 'Pipelines en prod' },
  { value: '3', countTo: null, suffix: '', label: 'Langues parlées' },
]

export const experience: Experience[] = [
  {
    id: 'devoteam',
    period: 'juin 2024 — present',
    duration: '2 ans',
    company: 'Devoteam',
    logo: 'https://pbs.twimg.com/profile_images/1465734821402005512/drXcIBUn_400x400.jpg',
    role: 'AI / ML / MLOps Consultant',
    via: null,
    location: 'Paris',
    desc: 'Missions de conseil AI/ML en environnements grands comptes — de la conception à l\'industrialisation en production.',
    tags: ['Consulting', 'GenAI', 'MLOps', 'AWS'],
    children: [
      {
        id: 'cnp',
        period: 'mars 2026 — présent',
        duration: '10 mois',
        company: 'CNP Assurances',
        logo: 'https://assets.cybervadis.com/strapi/assets/CNP_FINAL_9e4ab63e8e.png',
        role: 'AI / ML / MLOps Engineer',
        via: null,
        location: 'Paris · Hybride',
        desc: "Améliorer avec l'IA : MLOps, AWS SageMaker AI, Bedrock et GenAI en environnement réglementé (assurance).",
        bullets: [
          'Déploiement de LLM dans des Compute Pools Snowflake.',
          "Optimisation de l'inférence LLM (vLLM, …).",
          'Mise en place d\'une plateforme Streamlit pour les Data Scientists.',
          'Mise en place du MLOps et du monitoring pour les modèles IA.',
          'Mise à disposition des modèles Bedrock aux Data Scientists.',
          'Mise en place de bonnes pratiques de code et déploiement via Azure DevOps.',
        ],
        tags: ['Snowflake', 'AWS Bedrock', 'AWS SageMaker AI', 'vLLM', 'Streamlit', 'Azure DevOps', 'MLOps', 'GenAI'],
      },
      {
        id: 'ubisoft',
        period: 'jan 2026 — mars 2026',
        duration: '3 mois',
        company: 'Ubisoft × AWS',
        logo: 'https://icon-icons.com/download-file?file=https%3A%2F%2Fimages.icon-icons.com%2F2845%2FPNG%2F256%2Fubisoft_logo_icon_181393.png&id=181393&pack_or_individual=pack',
        role: 'Gen AI Engineer',
        via: 'collaboration stratégique',
        location: 'Remote',
        desc: "Dans le cadre d'une collaboration stratégique Ubisoft × AWS, conception et déploiement d'un système multi-agent production-ready avec Strands SDK sur AWS Bedrock AgentCore.",
        bullets: [
          'Orchestrateur central pour le routing intelligent, l\'orchestration multi-agent et la gestion d\'état global.',
          '2 pipelines RAG agentiques (Documentation + Glossaire) avec chunking custom via Lambda et optimisation des embeddings.',
          'Agent Jira automatisé via MCP & AgentCore pour la création de tickets et l\'automatisation des workflows.',
          'Infrastructure cloud industrialisée avec Terragrunt.',
          'Framework d\'évaluation LLM-as-judge : accuracy, taux d\'hallucination, fiabilité des tool-calls, latence.',
        ],
        tags: ['Strands SDK', 'Bedrock AgentCore', 'Multi-Agent', 'RAG', 'MCP', 'Terragrunt', 'LLM-as-judge'],
      },
      {
        id: 'decathlon',
        period: 'juil 2024 — déc 2025',
        duration: '1 an 6 mois',
        company: 'Decathlon',
        logo: 'https://cdn.illicado.com/assets/pim/f/b/0/9/fb09f454374ba501a15b5202a211e21fb98f01ba_dfecc40a9093c1780ead9bf9c59c3a86335f8391_Decathlon.svg?width=352&optimize=low&format=webply&fit=crop',
        role: 'Senior ML / MLOps Engineer',
        via: 'AIForecastSupply',
        location: 'Paris · Hybride',
        desc: "Au sein de l'équipe AIForecastSupply, conception de systèmes ML/MLOps pour la prévision de demande et la résilience supply chain.",
        bullets: [
          'Pipelines data & ML robustes avec Databricks, Spark et Airflow pour l\'ingestion et le training à grande échelle.',
          'Plateforme MLOps production-grade : CI/CD, déploiement automatisé, versioning et retraining.',
          'Qualité de code : Clean Code, tests unitaires & intégration (Databricks Bundles), linters, type hints.',
          'Monitoring continu du drift modèle et de la qualité data (Great Expectations + alertes PagerDuty).',
          'Algorithmes de backfill pour garantir l\'intégrité historique et les cycles de retraining cohérents.',
        ],
        tags: ['Databricks', 'Spark', 'Airflow', 'CI/CD', 'Great Expectations', 'PagerDuty', 'MLOps'],
      },
      {
        id: 'simple',
        period: 'juil 2024 — août 2024',
        duration: '2 mois',
        company: '+Simple',
        logo: 'https://cdn.prod.website-files.com/67f8d6056fca3737f5fa9f20/67ff416c251ae6b792c8fddb_webclip-%2BS.png',
        role: 'GenAI Consultant',
        via: 'assurance pro',
        location: 'Remote',
        desc: "+Simple est spécialisé dans les solutions d'assurance sur-mesure pour les professionnels.",
        bullets: [
          'Développement d\'un assistant RAG GenAI sur la documentation privée des produits d\'assurance.',
          'Guardrails et pipeline d\'évaluation pour garantir la fiabilité des réponses.',
        ],
        tags: ['RAG', 'Guardrails', 'AWS Bedrock', 'Langchain', 'LLM'],
      },
      {
        id: 'lequipe',
        period: 'juin 2024 — juil 2024',
        duration: '2 mois',
        company: "L'Équipe",
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/L_Equipe_Logo.svg/1280px-L_Equipe_Logo.svg.png',
        role: 'AI Engineer',
        via: '"2 Minutes Chrono"',
        location: 'Paris · Hybride',
        desc: '« 2 Minutes Chrono » : pipeline GenAI end-to-end pour produire automatiquement des podcasts olympiques quotidiens.',
        bullets: [
          'Architecture serverless AWS (CDK, Lambda, Step Functions, Bedrock).',
          'Workflow automatisé : collecte actu → résumé → script → TTS (ElevenLabs) → publication.',
          'Intégration de la tonalité éditoriale de L\'Équipe, déploiement continu et monitoring.',
        ],
        tags: ['AWS CDK', 'Lambda', 'Step Functions', 'Bedrock', 'ElevenLabs', 'Terraform'],
      },
    ],
  },
  {
    id: 'aircall',
    period: 'juil 2023 — juin 2024',
    duration: '1 an',
    company: 'Aircall',
    logo: 'https://cdn.prod.website-files.com/624dafb857ff7f142c0b7167/62b1824a9230a0efcf6883a8_aircall.png',
    role: 'Machine Learning Engineer',
    via: null,
    location: 'Paris · Remote',
    desc: 'Aircall est une plateforme cloud de communication et d\'intelligence client, intégrant téléphonie, outils IA conversationnels et workflows sales & support.',
    bullets: [
      'Développement de chatbots RAG pour automatiser les interactions clients.',
      'Benchmarks LLM pour évaluer et comparer les modèles de langage.',
      'Déploiement et optimisation à grande échelle de services Speech-to-Text et Text-to-Speech.',
      'Observabilité et monitoring avec Datadog (performance, latence, métriques d\'erreur).',
      'Collaboration cross-fonctionnelle ML, backend et produit pour délivrer des features IA en production.',
    ],
    tags: ['RAG', 'LLM Eval', 'STT/TTS', 'Datadog', 'Kubernetes', 'AWS Lambda'],
  },
  {
    id: 'youree',
    period: 'août 2020 — juil 2023',
    duration: '3 ans',
    company: 'Youree',
    logo: "https://www.youree.io/_next/static/media/Logo_Youree.3a6196df.svg",
    role: 'Data Scientist',
    via: 'V2G / smart-charging',
    location: 'Paris · Hybride',
    desc: 'Youree est une plateforme française de véhicule-to-grid (V2G) permettant d\'optimiser la recharge des voitures électriques et de valoriser leur flexibilité énergétique.',
    bullets: [
      'Prévisions séries temporelles (ARIMA, LSTM, GRU, XGBoost) pour anticiper les besoins opérationnels.',
      'Segmentation client non supervisée (KMeans, DBSCAN) et scoring d\'usage.',
      'Infrastructure cloud via Infrastructure as Code (Terraform).',
      'Cycle ML complet : déploiement, CI/CD, création d\'APIs et monitoring des modèles.',
      'R&D en collaboration avec l\'UTT de Troyes sur de nouveaux axes IA.',
      'Présentations en conférences et mentorat d\'alternants Data Scientists.',
    ],
    tags: ['Time Series', 'LSTM / GRU', 'XGBoost', 'Terraform', 'Airflow', 'MLOps', 'R&D'],
  },
]

export const projects: Project[] = [
  {
    id: 'multi-agent',
    featured: true,
    span: 12,
    tag: '⭐ Featured — Ubisoft × AWS · 2026',
    titleParts: [
      [{ text: 'Multi-Agent ' }, { text: 'system', italic: true }],
      [{ text: 'sur AWS Bedrock AgentCore' }],
    ],
    desc: 'Système production-ready : orchestrateur central, 2 pipelines RAG agentiques (documentation + glossaire) avec chunking custom Lambda, agent Jira via MCP, eval framework LLM-as-judge sur accuracy / hallucination / latency. Infra industrialisée Terragrunt.',
    tech: ['Strands SDK', 'Bedrock AgentCore', 'RAG', 'MCP', 'Lambda', 'Terragrunt', 'LLM-as-judge'],
    href: '#',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    id: 'genai',
    title: 'GenAI & Agents',
    skills: [
      { name: 'AWS Strands SDK', highlight: true },
      { name: 'Bedrock AgentCore', highlight: true },
      { name: 'RAG', highlight: false },
      { name: 'Multi-Agent', highlight: false },
      { name: 'MCP', highlight: false },
      { name: 'Evaluation', highlight: false },
      { name: 'Guardrails', highlight: false },
    ],
  },
  {
    id: 'mlops',
    title: 'MLOps & Data',
    skills: [
      { name: 'Databricks', highlight: true },
      { name: 'Spark', highlight: false },
      { name: 'Airflow', highlight: false },
      { name: 'MLflow', highlight: false },
      { name: 'Great Expectations', highlight: false },
      { name: 'PagerDuty', highlight: false },
      { name: 'CI/CD', highlight: false },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & IaC',
    skills: [
      { name: 'AWS', highlight: true },
      { name: 'SageMaker', highlight: false },
      { name: 'Bedrock', highlight: false },
      { name: 'Lambda', highlight: false },
      { name: 'Terraform', highlight: false },
      { name: 'Azure DevOps', highlight: false },
      { name: 'Docker', highlight: false },
    ],
  },
  {
    id: 'ml',
    title: 'ML / DL classique',
    skills: [
      { name: 'Python', highlight: true },
      { name: 'TensorFlow', highlight: false },
      { name: 'Keras', highlight: false },
      { name: 'LSTM / GRU', highlight: false },
      { name: 'CNN', highlight: false },
      { name: 'OpenCV', highlight: false },
      { name: 'Pandas', highlight: false },
    ],
  },
]

export const education: Education[] = [
  {
    id: 'ensisa',
    years: '2017 — 2020',
    school: 'ENSISA',
    degree: "Ecole Nationale Supérieure d'Ingénieurs Sud Alsace — Diplôme d'ingénieur, Informatique",
  },
  {
    id: 'cpge',
    years: '2015 — 2017',
    school: 'CPGE — MPSI / MP',
    degree: 'Classes préparatoires aux grandes écoles, Mathématiques & Physique',
  },
]

export const certifications: Certification[] = [
  {
    id: 'aws',
    badge: 'AWS',
    issuer: 'Amazon Web Services',
    name: 'Solutions',
    level: 'Architect',
    meta: 'Cloud · Architecture',
    verifyHref: '#',
  },
  {
    id: 'tf',
    badge: 'TF',
    issuer: 'HashiCorp',
    name: 'Terraform',
    level: 'Associate',
    meta: 'Infrastructure as Code',
    verifyHref: '#',
  },
  {
    id: 'snow',
    badge: '❄',
    issuer: 'Snowflake',
    name: 'SnowPro Core',
    level: 'Pro',
    meta: 'Data Platform',
    verifyHref: '#',
  },
]

export const languages: Language[] = [
  { id: 'fr', name: 'Français', level: 'Natif / Bilingue', percent: 100 },
  { id: 'en', name: 'Anglais', level: 'Professionnel', percent: 80 },
  { id: 'es', name: 'Espagnol', level: 'Élémentaire', percent: 30 },
  { id: 'py', name: 'Python', level: 'Au-delà du natif ✨', percent: 90 },
]

export const passions: Passion[] = [
  {
    id: 'dessin',
    num: '01 / Art',
    visual: 'dessin',
    title: 'Dessin réaliste',
    desc: "Portraits au crayon, graphite et fusain. J'aime cette tension entre le regard, la lumière et la patience — c'est l'inverse de l'IA générative, et c'est exactement pour ça que ça me ressource.",
  },
  {
    id: 'sport',
    num: '02 / Mouvement',
    visual: 'sport',
    title: 'Sport & endurance',
    desc: 'Le corps comme contrepoids du clavier. Course, salle, basket — ce qui fait du bien à la tête finit toujours par faire du bien au code.',
  },
  {
    id: 'read',
    num: '03 / Curiosité',
    visual: 'read',
    title: 'Lecture, ciné & code learning',
    desc: 'Toujours un livre ouvert, une série en cours, et un side project sur GitHub. J\'apprends en continu — nouveaux frameworks, papiers, prototypes du week-end.',
  },
]

export const socialLinks: SocialLink[] = [
  {
    id: 'li',
    num: '01',
    name: 'LinkedIn',
    host: 'linkedin.com/in/melchior-obame',
    href: 'https://www.linkedin.com/in/melchior-obame',
  },
  {
    id: 'gh',
    num: '02',
    name: 'GitHub',
    nameItalic: '— side projects',
    host: 'github.com/—',
    href: '#',
  },
  {
    id: 'bl',
    num: '03',
    name: 'Blog / Notes',
    host: 'à venir',
    href: '#',
  },
  {
    id: 'dr',
    num: '04',
    name: 'Carnet',
    nameItalic: 'de dessin',
    host: 'instagram / dribbble — à venir',
    href: '#',
  },
]
