import { useRef } from 'react'
import { m, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { FiMail, FiPhone, FiLinkedin, FiExternalLink } from 'react-icons/fi'
import { StatusPill } from '../ui/StatusPill'
import { RevealWrapper } from '../ui/RevealWrapper'
import { marqueeItems } from '../../data/portfolio'

const contactLinks = [
  { icon: FiPhone,    label: '+33 6 29 18 81 11', href: 'tel:+33629188111' },
  { icon: FiMail,     label: 'obamemelchior@gmail.com', href: 'mailto:obamemelchior@gmail.com' },
  { icon: FiLinkedin, label: 'linkedin/melchior-obame', href: 'https://www.linkedin.com/in/melchior-obame' },
  { icon: FiExternalLink, label: 'mellabs-ai-learning.vercel.app', href: 'https://mellabs-ai-learning.vercel.app/' },
]

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } },
}
const itemVariants = {
  hidden:  { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const marqueeContent = [...marqueeItems, ...marqueeItems]

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const photoY = useTransform(scrollY, [0, 600], [0, -60])

  // Interactive tilt: card follows the pointer in 3D, with a moving glare.
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 180, damping: 18, mass: 0.6 }
  const rotateY = useSpring(useTransform(px, [0, 1], [-12, 12]), spring)
  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), spring)
  const glareX = useTransform(px, [0, 1], [0, 100])
  const glareY = useTransform(py, [0, 1], [0, 100])
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), transparent 55%)`
  const scale = useSpring(1, spring)

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') scale.set(1.03)
  }
  const onPointerLeave = () => {
    px.set(0.5)
    py.set(0.5)
    scale.set(1)
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-[120px] pb-[60px]"
    >
      {/* blobs */}
      <div
        className="absolute rounded-full blur-[60px] pointer-events-none -z-10"
        style={{
          width: 480, height: 480,
          background: 'var(--accent)',
          top: -120, left: -180, opacity: 0.35,
        }}
      />
      <div
        className="absolute rounded-full blur-[60px] pointer-events-none -z-10"
        style={{
          width: 380, height: 380,
          background: 'var(--secondary)',
          bottom: -120, right: '20%', opacity: 0.25,
        }}
      />
      <div
        className="absolute rounded-full blur-[60px] pointer-events-none -z-10"
        style={{
          width: 280, height: 280,
          background: 'var(--highlight)',
          top: '40%', right: -100, opacity: 0.35,
        }}
      />

      <div className="container">
        <StatusPill />

        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-[clamp(32px,5vw,80px)] items-center flex-1 pt-10">
          {/* Left — name + meta */}
          <div>
            <h1
              className="font-display text-[clamp(52px,8.5vw,136px)] leading-[0.9] tracking-[-0.035em] [text-wrap:balance]"
            >
              <span className="block italic">Melchior</span>
              <span className="block font-sans font-semibold tracking-[-0.04em]">
                Obame<span className="text-accent">.</span>
              </span>
            </h1>

            <RevealWrapper delay={0.1}>
              <div className="mt-8 inline-flex items-center gap-3 px-4 py-2.5 rounded-full border border-accent/40 bg-accent/8">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span className="font-mono text-sm font-medium tracking-[0.06em] text-ink">
                  AI / ML / MLOps — Senior Engineer
                </span>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={0.18}>
              <div className="mt-10 max-w-[620px] border-t border-[var(--line)] pt-8 flex flex-col gap-8">
                <dl className="grid grid-cols-[88px_1fr] items-baseline gap-x-5 gap-y-4 font-mono text-xs text-ink-2 tracking-[0.04em]">
                  <dt className="uppercase text-ink-3">Focus</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {['GenAI', 'Multi-Agent', 'MLOps', 'AWS'].map((t) => (
                      <span key={t} className="px-2 py-0.5 border border-[var(--line)] rounded text-ink">
                        {t}
                      </span>
                    ))}
                  </dd>
                  <dt className="uppercase text-ink-3">Lieu</dt>
                  <dd className="text-ink">Paris, FR</dd>
                  <dt className="uppercase text-ink-3">Actuellement</dt>
                  <dd className="text-ink">CNP Assurances · 2026</dd>
                </dl>

                <m.ul
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[var(--line)] pt-6"
                >
                  {contactLinks.map(({ icon: Icon, label, href }) => (
                    <m.li key={href} variants={itemVariants} className="min-w-0">
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group inline-flex max-w-full items-center gap-3 font-mono text-[12px] text-ink-2 hover:text-accent transition-colors duration-200"
                      >
                        <span className="shrink-0 w-7 h-7 rounded-full border border-[var(--line)] grid place-items-center group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink transition-all duration-200">
                          <Icon size={12} />
                        </span>
                        <span className="truncate">{label}</span>
                      </a>
                    </m.li>
                  ))}
                </m.ul>
              </div>
            </RevealWrapper>
          </div>

          {/* Right — photo card */}
          <m.div
            ref={photoRef}
            style={{ y: photoY, perspective: 1000 }}
            className="relative aspect-[3/4] w-full max-w-[380px] ml-auto md:self-start md:-mt-10"
            onPointerMove={onPointerMove}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
          >
            <m.div
              className="relative h-full w-full"
              style={{ rotateX, rotateY, scale, transformStyle: 'preserve-3d' }}
            >
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, var(--bg-2), var(--highlight))',
                boxShadow: '0 30px 80px -30px rgba(0,0,0,0.35)',
                transform: 'rotate(2deg)',
                borderRadius: 'var(--radius)',
              }}
            />
            {/* portrait */}
            <img
              src="/images/profile.jpg"
              alt="Portrait de Melchior Obame"
              width={740}
              height={740}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top"
              style={{ borderRadius: 'var(--radius)' }}
            />
            {/* glare */}
            <m.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: glare, borderRadius: 'var(--radius)', mixBlendMode: 'soft-light' }}
            />
            {/* sticker */}
            <div
              className="absolute z-20 -top-[22px] -right-[22px] w-[110px] h-[110px] rounded-full bg-accent text-accent-ink grid place-items-center font-mono text-[10px] tracking-[0.12em] text-center p-3"
              style={{
                transform: 'rotate(-12deg)',
                animation: 'spin 20s linear infinite',
              }}
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                <defs>
                  <path
                    id="circ"
                    d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                  />
                </defs>
                <text fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" letterSpacing="2">
                  <textPath href="#circ">AVAILABLE · 2026 · AVAILABLE · 2026 · </textPath>
                </text>
              </svg>
              <span className="relative z-10">★</span>
            </div>

            </m.div>
          </m.div>
        </div>
      </div>

      {/* marquee */}
      <div
        className="border-t border-b border-[var(--line)] py-5 overflow-hidden whitespace-nowrap font-display italic text-[clamp(36px,5vw,72px)] leading-none mt-10"
        aria-hidden="true"
      >
        <div className="marquee-track inline-flex gap-12">
          {[...marqueeContent, ...marqueeContent].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-12">
              {item}
              {i % 1 === 0 && (
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-8 h-8 shrink-0 text-accent"
                  style={{ animation: 'spin 8s linear infinite' }}
                >
                  <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
                </svg>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
