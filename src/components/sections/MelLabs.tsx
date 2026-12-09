import {
  ArrowUpRight,
  BookOpenCheck,
  FlaskConical,
  Layers,
  Map,
  Route,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { RevealWrapper } from '../ui/RevealWrapper'
import { Eyebrow } from '../ui/Eyebrow'

const SITE_URL = 'https://mellabs-ai-learning.vercel.app/'
const REPO_URL = 'https://github.com/MelchiorObame/mellabs-ai-learning'

interface Item {
  title: string
  desc: string
  icon: LucideIcon
}

const items: Item[] = [
  {
    title: 'Formations',
    desc: 'Parcours Machine Learning (MLOps, optimisation, déploiement) et IA générative, pour construire des systèmes résilients jusqu’à la production.',
    icon: BookOpenCheck,
  },
  {
    title: 'Tooling Map',
    desc: 'Cartographie de l’écosystème technique IA : Cloud, MLOps, GenAI, observabilité, sécurité et GreenOps.',
    icon: Map,
  },
  {
    title: 'Mes outils',
    desc: 'Les outils que j’utilise vraiment : Pipecat, LiveKit Agents, Axolotl, DeepSpeed, Triton, LM Studio, ComfyUI…',
    icon: Wrench,
  },
  {
    title: 'Projets',
    desc: 'Cas pratiques du prototype à la production (ex. Text-to-SQL avec LLM), classés par niveau et par thème : agents & RAG, voix & multimodal, MLOps, edge & GPU.',
    icon: FlaskConical,
  },
  {
    title: 'Roadmap',
    desc: 'Les fondamentaux pour démarrer : API, LLM, tokens, fenêtre de contexte, inférence vs entraînement, modèles ouverts ou hébergés.',
    icon: Route,
  },
  {
    title: 'Bonnes pratiques',
    desc: 'Structurer un projet ML, GenAI ou MCP : organisation, tests, CI/CD, sécurité, configuration et patterns recommandés.',
    icon: ShieldCheck,
  },
]

const extras = ['Articles', 'Glossaire', 'Veille', 'Assistant IA intégré']

export function MelLabs() {
  return (
    <section id="mellabs" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <RevealWrapper>
          <Eyebrow icon={Layers}>MelLabs — 03b</Eyebrow>
        </RevealWrapper>

        <RevealWrapper>
          <h2 className="font-display text-[clamp(40px,5.5vw,84px)] leading-[0.95] tracking-[-0.02em] mb-6">
            MelLabs, <span className="italic text-ink-2">ma plateforme d&apos;apprentissage.</span>
          </h2>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-[17px] text-ink-2 leading-[1.7] max-w-[64ch] mb-12">
            Un site open source que j&apos;ai construit pour partager ce que je pratique :
            apprendre l&apos;ingénierie IA en production, avec des cours, des projets concrets et
            une cartographie des outils.
          </p>
        </RevealWrapper>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ title, desc, icon: Icon }, i) => (
            <li key={title} className="flex">
              <RevealWrapper delay={(i % 3) * 0.08} className="flex w-full">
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

        <RevealWrapper>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-[var(--bg)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-ink"
            >
              Visiter MelLabs
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-3 text-[14px] font-medium text-ink-2 transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <FiGithub size={15} aria-hidden="true" />
              Code source
            </a>
            <span className="font-mono text-[12px] text-ink-3 sm:ml-3">
              + {extras.join(' · ')}
            </span>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
