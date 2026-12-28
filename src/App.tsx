import { useEffect, useState } from 'react'
import { Play, Menu, X } from 'lucide-react'
import { certificates, profile, projects, type Certificate } from './data'
import { About, CertLightbox, Certificates, Contact, Experience, Projects, Resume, Skills } from './Sections'
import portrait from './assets/portrait.jpg'

export function Logo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 256 256" fill="none">
      <path
        d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z"
        fill="white"
      />
    </svg>
  )
}

const NAV = [
  { label: 'ABOUT', id: 'about' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'PROJECTS', id: 'projects' },
  { label: 'SKILLS', id: 'skills' },
  { label: 'CERTIFICATES', id: 'certificates' },
  { label: 'RESUME', id: 'resume' },
  { label: 'TALK', id: 'talk' },
]

// [label, detail]: detail is hidden on small screens
const FOCUS: [string, string][] = [
  ['Software Engineering', '(DSA, OOP)'],
  ['Backend & APIs', '(Flask, Django, REST)'],
  ['Machine & Deep Learning', ''],
  ['Big Data', '(Hadoop, Spark, Hive)'],
  ['Databases', '(SQL & NoSQL)'],
  ['Docker / Git / Linux', ''],
]

const PIXEL_WORD = 'font-pixel font-normal text-[1.25em] inline-block leading-none align-baseline'

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cert, setCert] = useState<Certificate | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setCert(null)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  // lock page scroll while an overlay is open
  useEffect(() => {
    document.body.style.overflow = menuOpen || cert ? 'hidden' : ''
  }, [menuOpen, cert])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollTo(id)
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <div className="relative w-full bg-black text-white">
      {/* FIXED HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-40 px-5 sm:px-6 md:px-10 lg:px-14 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? 'bg-black/70 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <nav className={`flex items-center justify-between transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
          <a href="#top" onClick={go('top')} aria-label="Back to top" className="flex items-center gap-3">
            <Logo />
            <span
              className={`text-sm tracking-wide transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
            >
              TANMAY <span className="font-pixel text-base">RANA</span>
            </span>
          </a>
          <div className={`hidden gap-8 text-sm tracking-wide ${scrolled ? '' : 'md:flex'}`}>
            {NAV.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className="hover:opacity-70 transition-opacity">
                {l.label}
              </a>
            ))}
          </div>
          <button
            className={`p-2 hover:opacity-70 ${scrolled ? '' : 'md:hidden'}`}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-svh w-full overflow-hidden">
        {profile.heroVideo ? (
          <video
            src={profile.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover lg:scale-[1.2]"
          />
        ) : (
          <div className="absolute inset-0" aria-hidden>
            <div className="absolute left-1/2 bottom-[16%] sm:bottom-[8%] lg:bottom-0 -translate-x-1/2 h-[62%] sm:h-[72%] lg:h-[88%] aspect-[1309/1202]">
              <img src={portrait} alt="" className="hero-portrait h-full w-full object-cover" />
              <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-black to-transparent" />
            </div>
            <div className="hero-scanlines absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/50 to-transparent" />
          </div>
        )}

        <div className="relative z-10 flex min-h-svh flex-col px-5 sm:px-6 md:px-10 lg:px-14">
          {/* spacer for fixed nav */}
          <div className="h-[76px] shrink-0" />

          <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            <div>
              <h2 className="text-lg md:text-xl tracking-wide leading-tight">
                <span className="block font-normal">{profile.firstName}</span>
                <span className="block font-pixel text-2xl md:text-3xl">{profile.lastName}</span>
              </h2>
              <div className="text-[10px] text-white/50 mt-3">*</div>
              <p className="font-pixel mt-1 text-xs text-white/60 leading-relaxed">
                Software engineer &amp; AI/ML
                <br />
                builder. B.Tech CSE at
                <br />
                Manipal University Jaipur,
                <br />
                class of 2027
              </p>
            </div>

            <div className="text-right lg:text-left">
              <h2 className="text-lg md:text-xl tracking-wide leading-tight">
                <span className="block font-normal">SOFTWARE &amp;</span>
                <span className="block font-pixel text-2xl md:text-3xl">AI ENGINEER</span>
              </h2>
            </div>

            <div>
              <div className="text-base tracking-widest text-white/50 uppercase mb-3 font-pixel">What I Do</div>
              <p className="text-sm text-white/90 leading-relaxed max-w-[240px]">
                I design and ship end-to-end software, from clean backends and APIs to ML models and data pipelines
                that hold up at scale
              </p>
            </div>

            <div className="text-right lg:text-left">
              <div className="text-base tracking-widest text-white/50 uppercase mb-3 font-pixel">Focus</div>
              <ul className="text-sm text-white/90 leading-relaxed space-y-0.5">
                {FOCUS.map(([label, detail]) => (
                  <li key={label}>
                    {label}
                    {detail && <span className="hidden md:inline"> {detail}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex-1 min-h-16" />

          <div className="pb-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-end">
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] tracking-wide uppercase font-normal"
                style={{ lineHeight: 0.72 }}
              >
                I BUILD SMART
                <br />
                <span className={PIXEL_WORD}>SOFTWARE</span> FOR
                <br />
                THE REAL
                <br />
                <span className={PIXEL_WORD}>WORLD</span>
              </h1>

              <div className="flex flex-col gap-4 sm:gap-6 justify-end">
                <a
                  href="#projects"
                  onClick={go('projects')}
                  className="self-start flex items-center gap-3 border border-white/30 px-6 py-3 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <Play size={14} fill="white" />
                  <span className="text-sm tracking-wider">VIEW PROJECTS</span>
                </a>

                <div className="self-start lg:self-end flex flex-wrap items-stretch gap-2 sm:gap-3 text-sm text-white/80">
                  <a href="#projects" onClick={go('projects')} className="bg-[#0B0B0B] px-3 sm:px-4 py-2 flex items-center gap-2 hover:bg-[#151515] transition-colors">
                    <span className="font-bold text-sm sm:text-base tracking-tight">Amazon ML</span>
                    <span className="text-white/50 text-xs">&apos;26</span>
                  </a>
                  <a href="#certificates" onClick={go('certificates')} className="bg-[#0B0B0B] px-3 sm:px-4 py-2 flex items-center gap-2 hover:bg-[#151515] transition-colors">
                    <span className="font-bold text-lg sm:text-xl">Cisco</span>
                    <span className="text-white/50 text-xs">x6</span>
                  </a>
                  <a href="#certificates" onClick={go('certificates')} className="bg-[#0B0B0B] px-3 sm:px-4 py-2 flex items-center gap-2 hover:bg-[#151515] transition-colors">
                    <span className="font-bold text-[10px] sm:text-xs tracking-tight">Certifications</span>
                    <span className="text-white/50 text-xs">x{certificates.length}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 pt-4">
              <p className="text-xs text-white/60">
                Open to SDE, ML &amp; data roles, internships and full-time.{' '}
                <a href="#talk" onClick={go('talk')} className="text-red-500 hover:text-red-400 transition-colors">
                  Get in touch
                </a>
              </p>
              <p className="text-xs text-white/60 sm:text-right">
                {projects.length} featured projects &bull; 1 internship &bull; {certificates.length} certifications
              </p>
            </div>
          </div>
        </div>
      </section>

      <main>
        <About />
        <Experience onOpenCert={setCert} />
        <Projects />
        <Skills />
        <Certificates onOpen={setCert} />
        <Resume />
        <Contact />
      </main>

      <footer className="px-5 sm:px-6 md:px-10 lg:px-14 py-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
        <span>© {new Date().getFullYear()} Tanmay Rana</span>
        <a href="#top" onClick={go('top')} className="hover:text-white transition-colors">
          BACK TO TOP ↑
        </a>
      </footer>

      {/* FULLSCREEN MENU */}
      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between px-6 md:px-10 lg:px-14 py-6">
          <Logo />
          <button className="p-2 hover:opacity-70" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center flex-1 gap-6 md:gap-8">
          {NAV.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={go(l.id)}
              className={`group flex items-baseline gap-4 text-2xl md:text-4xl tracking-widest hover:opacity-70 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: menuOpen ? `${100 + i * 60}ms` : '0ms' }}
            >
              <span className="font-pixel text-sm text-white/40">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
      </div>

      <CertLightbox cert={cert} onClose={() => setCert(null)} />
    </div>
  )
}
