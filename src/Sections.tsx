import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail, X, Maximize2 } from 'lucide-react'
import {
  about,
  certificates,
  education,
  experience,
  profile,
  projects,
  skills,
  type CertCategory,
  type Certificate,
} from './data'
import resumeImg from './assets/resume.jpg'

/* ---------- certificate assets (picked up automatically) ---------- */
const certAssets = import.meta.glob('./assets/certificates/*.{pdf,jpg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const asset = (file: string | undefined, ext: string) =>
  file ? certAssets[`./assets/certificates/${file}.${ext}`] : undefined
export const certImage = (file?: string) => asset(file, 'jpg') ?? asset(file, 'png') ?? asset(file, 'webp')
export const certPdf = (file?: string) => asset(file, 'pdf')

/* ---------- helpers ---------- */
function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const Label = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`text-base tracking-widest text-white/50 uppercase mb-3 font-pixel ${className}`}>{children}</div>
)

function SectionHeader({ index, a, b, aside }: { index: string; a: string; b: string; aside?: React.ReactNode }) {
  return (
    <Reveal className="mb-10 md:mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-6">
      <div>
        <div className="font-pixel text-white/40 text-base tracking-widest">{index}</div>
        <h2 className="mt-2 text-4xl md:text-6xl uppercase tracking-wide" style={{ lineHeight: 0.9 }}>
          {a} <span className="font-pixel text-[1.15em]">{b}</span>
        </h2>
      </div>
      {aside && <div className="text-sm text-white/60 max-w-sm md:text-right">{aside}</div>}
    </Reveal>
  )
}

const Section = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-20 px-5 sm:px-6 md:px-10 lg:px-14 py-20 md:py-28">
    {children}
  </section>
)

const btn =
  'inline-flex items-center gap-2 border border-white/30 px-4 py-2 text-xs tracking-wider bg-white/5 hover:bg-white/10 transition-colors'

/* ---------- ABOUT ---------- */
export function About() {
  return (
    <Section id="about">
      <SectionHeader index="01" a="ABOUT" b="ME" />
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <Reveal>
          <p className="text-2xl md:text-3xl leading-snug text-white">{about.intro}</p>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-6 text-base md:text-lg leading-relaxed text-white/70 max-w-3xl">
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={120}>
          <Label>Quick facts</Label>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {about.facts.map(([k, v]) => (
              <div key={k} className="py-3 flex justify-between gap-6 text-sm">
                <dt className="text-white/50">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <Label className="mt-10">Education</Label>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {education.map((e) => (
              <li key={e.school} className="py-4 flex justify-between gap-6">
                <div>
                  <div className="text-sm font-medium">{e.school}</div>
                  <div className="text-xs text-white/50 mt-1">
                    {e.detail} · {e.years}
                  </div>
                </div>
                <div className="font-pixel text-xl leading-none shrink-0">{e.meta}</div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4 border border-white/10">
        {about.pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 80} className="bg-black p-6 h-full">
            <div className="font-pixel text-white/40">0{i + 1}</div>
            <h3 className="mt-3 text-lg uppercase tracking-wide">{p.title}</h3>
            <p className="mt-2 text-sm text-white/60 leading-relaxed">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ---------- EXPERIENCE ---------- */
export function Experience({ onOpenCert }: { onOpenCert: (c: Certificate) => void }) {
  return (
    <Section id="experience">
      <SectionHeader index="02" a="EXPERI" b="ENCE" />
      {experience.map((x) => {
        const cert = certificates.find((c) => c.file === x.certificate)
        const img = certImage(x.certificate)
        return (
          <Reveal key={x.role} className="grid gap-8 lg:grid-cols-[1fr_1fr] items-center">
            <div>
              <div className="text-xs tracking-wider text-white/50 uppercase">{x.period}</div>
              <h3 className="mt-2 text-2xl md:text-3xl">{x.role}</h3>
              <div className="mt-1 text-sm text-white/60">{x.org}</div>
              <p className="mt-5 text-base text-white/75 leading-relaxed max-w-xl">{x.text}</p>
            </div>
            {img && cert && (
              <button
                onClick={() => onOpenCert(cert)}
                className="group relative block overflow-hidden border border-white/10 bg-white"
              >
                <img src={img} alt={cert.title} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                <span className="absolute bottom-3 right-3 bg-black/80 px-3 py-1.5 text-xs tracking-wider flex items-center gap-1.5">
                  <Maximize2 size={12} /> VIEW CERTIFICATE
                </span>
              </button>
            )}
          </Reveal>
        )
      })}
    </Section>
  )
}

/* ---------- PROJECTS ---------- */
export function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        index="03"
        a="SELECTED"
        b="PROJECTS"
        aside="Four builds that cover the full stack: generative AI, machine learning, distributed data and a travel web app."
      />
      <div className="space-y-24 md:space-y-32">
        {projects.map((p, i) => (
          <article key={p.title} className="grid gap-10 lg:grid-cols-[2fr_3fr]">
            <Reveal className="lg:sticky lg:top-28 self-start">
              <div className="font-pixel text-white/40 text-lg">0{i + 1} / 0{projects.length}</div>
              <h3 className="mt-2 text-3xl md:text-5xl uppercase tracking-wide" style={{ lineHeight: 0.95 }}>
                {p.title}
              </h3>
              <div className="mt-3 text-sm text-white/60">{p.subtitle}</div>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="bg-[#0B0B0B] border border-white/10 px-2.5 py-1 text-[11px] text-white/75">
                    {t}
                  </span>
                ))}
              </div>
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className={`${btn} mt-6`}>
                VIEW ON GITHUB <ArrowUpRight size={14} />
              </a>
            </Reveal>

            <div>
              <Reveal>
                <p className="text-xl md:text-2xl leading-snug text-white border-l-2 border-red-500 pl-5">{p.hook}</p>
              </Reveal>
              <Reveal delay={60}>
                <Label className="mt-10">The problem</Label>
                <p className="text-base text-white/75 leading-relaxed">{p.problem}</p>
              </Reveal>
              <Reveal delay={60}>
                <Label className="mt-8">What I built</Label>
                <ul className="space-y-3">
                  {p.built.map((b, j) => (
                    <li key={b} className="flex gap-4 text-base text-white/75 leading-relaxed">
                      <span className="font-pixel text-white/35 pt-0.5">{String.fromCharCode(65 + j)}</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={60}>
                <div className="mt-8 bg-white/[0.04] border border-white/10 p-5">
                  <Label className="mb-2">{p.takeaway.label}</Label>
                  <p className="text-sm md:text-base text-white/80 leading-relaxed">{p.takeaway.text}</p>
                </div>
              </Reveal>
              <Reveal delay={60}>
                <div className="mt-8 grid grid-cols-3 border-y border-white/10 divide-x divide-white/10">
                  {p.highlights.map((h) => (
                    <div key={h.label} className="py-5 px-3 first:pl-0">
                      <div className="text-2xl md:text-3xl font-semibold tracking-tight">{h.value}</div>
                      <div className="mt-1 text-[11px] md:text-xs text-white/50 leading-snug">{h.label}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

/* ---------- SKILLS ---------- */
export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader index="04" a="TECHNICAL" b="SKILLS" />
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 3) * 80}>
            <Label>{s.group}</Label>
            <div className="flex flex-wrap gap-2">
              {s.items.map((it) => (
                <span key={it} className="bg-[#0B0B0B] border border-white/10 px-3 py-1.5 text-sm text-white/85">
                  {it}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ---------- CERTIFICATES ---------- */
const FILTERS: ('All' | CertCategory)[] = ['All', 'AI & Data', 'Programming', 'Networking', 'Internship']

export function Certificates({ onOpen }: { onOpen: (c: Certificate) => void }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const withImage = certificates.filter((c) => certImage(c.file))
  const textOnly = certificates.filter((c) => !certImage(c.file))
  const shown = withImage.filter((c) => filter === 'All' || c.category === filter)

  return (
    <Section id="certificates">
      <SectionHeader
        index="05"
        a="CERTIFI"
        b="CATIONS"
        aside={`${certificates.length} certifications from Cisco, NPTEL (IIT Madras, IIT Ropar), Meta / Coursera, 360DigiTMG and Manipal University Jaipur.`}
      />
      <Reveal className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-xs tracking-wider border transition-colors ${
              filter === f ? 'bg-white text-black border-white' : 'border-white/20 text-white/70 hover:border-white/50'
            }`}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c, i) => (
          <Reveal key={c.title} delay={(i % 3) * 70}>
            <button onClick={() => onOpen(c)} className="group block w-full text-left">
              <div className="relative overflow-hidden border border-white/10 bg-white aspect-[1.414]">
                <img
                  src={certImage(c.file)}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                <span className="absolute bottom-3 right-3 bg-black/80 px-2.5 py-1 text-[11px] tracking-wider flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={11} /> VIEW
                </span>
              </div>
              <div className="mt-3 text-sm leading-snug group-hover:opacity-70 transition-opacity">{c.title}</div>
              <div className="mt-1 text-xs text-white/50">
                {[c.issuer, c.date].filter(Boolean).join(' · ')}
              </div>
            </button>
          </Reveal>
        ))}
      </div>
      {textOnly.length > 0 && filter === 'All' && (
        <Reveal className="mt-12">
          <Label>Also completed</Label>
          <ul className="flex flex-wrap gap-2">
            {textOnly.map((c) => (
              <li key={c.title} className="bg-[#0B0B0B] border border-white/10 px-3 py-2 text-sm text-white/80">
                {c.title}
                <span className="text-white/40"> · {[c.issuer, c.date].filter(Boolean).join(' · ')}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </Section>
  )
}

export function CertLightbox({ cert, onClose }: { cert: Certificate | null; onClose: () => void }) {
  const [shown, setShown] = useState<Certificate | null>(cert)
  useEffect(() => {
    if (cert) setShown(cert)
  }, [cert])
  const open = cert !== null
  const pdf = certPdf(shown?.file)
  return (
    <div
      className={`fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      onClick={onClose}
      role="dialog"
      aria-hidden={!open}
    >
      <div className="flex items-start justify-between gap-6 px-5 sm:px-6 md:px-10 py-5" onClick={(e) => e.stopPropagation()}>
        <div>
          <div className="text-sm md:text-base">{shown?.title}</div>
          <div className="text-xs text-white/50 mt-1">{[shown?.issuer, shown?.date].filter(Boolean).join(' · ')}</div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {pdf && (
            <a href={pdf} target="_blank" rel="noopener noreferrer" className={`${btn} hidden sm:inline-flex`}>
              OPEN PDF <ArrowUpRight size={12} />
            </a>
          )}
          {shown?.verify && (
            <a href={shown.verify} target="_blank" rel="noopener noreferrer" className={`${btn} hidden sm:inline-flex`}>
              VERIFY <ArrowUpRight size={12} />
            </a>
          )}
          <button className="p-2 hover:opacity-70" onClick={onClose} aria-label="Close">
            <X size={24} />
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 flex items-center justify-center px-5 pb-8">
        {shown && (
          <img
            src={certImage(shown.file)}
            alt={shown.title}
            onClick={(e) => e.stopPropagation()}
            className={`max-h-full max-w-full object-contain shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              open ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
          />
        )}
      </div>
      <div className="sm:hidden flex justify-center gap-2 pb-6" onClick={(e) => e.stopPropagation()}>
        {pdf && (
          <a href={pdf} target="_blank" rel="noopener noreferrer" className={btn}>
            OPEN PDF <ArrowUpRight size={12} />
          </a>
        )}
        {shown?.verify && (
          <a href={shown.verify} target="_blank" rel="noopener noreferrer" className={btn}>
            VERIFY <ArrowUpRight size={12} />
          </a>
        )}
      </div>
    </div>
  )
}

/* ---------- RESUME ---------- */
export function Resume() {
  return (
    <Section id="resume">
      <SectionHeader
        index="06"
        a="MY"
        b="RESUME"
        aside={
          <span className="inline-flex flex-wrap gap-2 md:justify-end">
            <a href={profile.resume} download className={btn}>
              DOWNLOAD PDF <Download size={14} />
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={btn}>
              OPEN IN NEW TAB <ArrowUpRight size={14} />
            </a>
          </span>
        }
      />
      <Reveal>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="block mx-auto max-w-4xl bg-white shadow-[0_0_80px_rgba(255,255,255,0.06)] hover:opacity-95 transition-opacity"
        >
          <img src={resumeImg} alt="Tanmay Rana's resume" loading="lazy" className="w-full" />
        </a>
      </Reveal>
    </Section>
  )
}

/* ---------- CONTACT ---------- */
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`

function useCopyEmail() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // fallback for browsers without clipboard API access
      const ta = document.createElement('textarea')
      ta.value = profile.email
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }
  return { copied, copy }
}

export function Contact() {
  const { copied, copy } = useCopyEmail()
  const links = [
    { label: 'GitHub', value: 'github.com/tanmay-005', href: profile.github },
    { label: 'LinkedIn', value: 'LinkedIn', href: profile.linkedin },
    { label: 'LeetCode', value: 'LeetCode', href: profile.leetcode },
    { label: 'Resume', value: 'Download PDF', href: profile.resume },
  ].filter((l) => l.href)
  return (
    <Section id="talk">
      <SectionHeader index="07" a="LET'S" b="TALK" />
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-2xl md:text-4xl leading-tight">
            Open to SDE, ML and data roles, both 6 to 12 month internships and full-time.
          </p>
          <p className="mt-6 text-base text-white/60 max-w-lg">
            Have a role, a project or just a question? Email is the fastest way to reach me. I usually reply within a
            day.
          </p>
          <button
            onClick={copy}
            aria-live="polite"
            className={`mt-8 inline-flex items-center gap-3 border px-6 py-3 backdrop-blur-sm transition-colors ${
              copied ? 'border-white bg-white text-black' : 'border-white/30 bg-white/5 hover:bg-white/10'
            }`}
          >
            <span className="text-sm tracking-wider">{copied ? 'EMAIL COPIED' : 'SAY HELLO'}</span>
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs tracking-wider text-white/50">
            <span>{profile.email}</span>
            <a href={GMAIL_COMPOSE} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors inline-flex items-center gap-1">
              OPEN IN GMAIL <ArrowUpRight size={12} />
            </a>
            <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors inline-flex items-center gap-1">
              OPEN MAIL APP <Mail size={12} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            <li>
              <button
                onClick={copy}
                className="w-full py-5 flex items-center justify-between gap-4 hover:opacity-70 transition-opacity"
              >
                <span className="font-pixel text-white/50 text-lg uppercase tracking-widest">Email</span>
                <span className="flex items-center gap-2 text-sm md:text-lg text-right break-all">
                  {copied ? 'Copied!' : profile.email} {copied ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
            </li>
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-5 flex items-center justify-between gap-4 hover:opacity-70 transition-opacity"
                >
                  <span className="font-pixel text-white/50 text-lg uppercase tracking-widest">{l.label}</span>
                  <span className="flex items-center gap-2 text-sm md:text-lg text-right break-all">
                    {l.value} <ArrowUpRight size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
