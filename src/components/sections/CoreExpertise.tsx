import {
  Bot,
  Sparkles,
  Workflow,
  Cloud,
  LineChart,
  Database,
  ShieldCheck,
  Code2,
  Layers,
  type LucideIcon,
} from 'lucide-react'
import { RevealWrapper } from '../ui/RevealWrapper'
import { Eyebrow } from '../ui/Eyebrow'

interface Expertise {
  title: string
  desc: string
  icon: LucideIcon
}

// Order is intentional: current positioning (agentic AI, GenAI, MLOps) first.
const expertise: Expertise[] = [
  {
    title: 'Agentic AI & Orchestration',
    desc: "Conception et déploiement de systèmes multi-agents, de workflows intelligents et d'agents IA intégrant des outils.",
    icon: Bot,
  },
  {
    title: 'Generative AI & LLM Engineering',
    desc: "Construction d'architectures RAG, d'applications propulsées par des LLM et de solutions d'IA multimodales.",
    icon: Sparkles,
  },
  {
    title: 'Production MLOps & LLMOps',
    desc: "Industrialisation des systèmes d'IA avec des pipelines ML automatisés, de la CI/CD, du versioning de modèles et du déploiement continu.",
    icon: Workflow,
  },
  {
    title: 'Cloud & AI Architecture',
    desc: "Conception d'architectures IA cloud-native et serverless scalables, avec de l'infrastructure as code.",
    icon: Cloud,
  },
  {
    title: 'Machine Learning & Data Science',
    desc: "Développement de modèles prédictifs pour la prévision de séries temporelles, le scoring, le clustering et la détection d'anomalies.",
    icon: LineChart,
  },
  {
    title: 'Data Engineering & Orchestration',
    desc: "Construction de pipelines de données fiables et scalables, avec contrôles qualité automatisés et orchestration des workflows.",
    icon: Database,
  },
  {
    title: 'AI Evaluation & Observability',
    desc: "Fiabilité de l'IA via l'évaluation des LLM, la détection de drift, le suivi des performances et l'alerting automatisé.",
    icon: ShieldCheck,
  },
  {
    title: 'Software & AI Engineering',
    desc: "Développement d'applications Python maintenables, d'APIs d'inférence et de services IA de niveau production.",
    icon: Code2,
  },
]

export function CoreExpertise() {
  return (
    <section id="expertise" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <RevealWrapper>
          <Eyebrow icon={Layers}>Core Expertise — 01b</Eyebrow>
        </RevealWrapper>
        <RevealWrapper>
          <h2 className="font-display text-[clamp(40px,5.5vw,84px)] leading-[0.95] tracking-[-0.02em] mb-6">
            Core <span className="italic text-ink-2">Expertise</span>
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-[17px] text-ink-2 leading-[1.7] max-w-[60ch] mb-16">
            Building scalable, reliable and production-ready AI systems, from experimentation to
            deployment.
          </p>
        </RevealWrapper>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {expertise.map(({ title, desc, icon: Icon }, i) => (
            <li key={title} className="flex">
              <RevealWrapper delay={(i % 4) * 0.08} className="flex w-full">
                <article className="group flex w-full flex-col gap-4 rounded-[var(--radius)] border border-[var(--line)] bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink">
                    <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="font-display italic text-[24px] leading-[1.15] font-normal">
                    {title}
                  </h3>
                  <p className="text-sm text-ink-2 leading-[1.6]">{desc}</p>
                </article>
              </RevealWrapper>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
