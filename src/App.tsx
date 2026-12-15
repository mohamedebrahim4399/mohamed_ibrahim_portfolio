import { Portrait } from './Portrait'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Braces,
  Check,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  Copy,
  Database,
  Download,
  Gauge,
  Github,
  GraduationCap,
  HeartPulse,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Smartphone,
  Wrench,
  X,
} from 'lucide-react'
import { cv, email, github, jobs, linkedin, projects, type Project } from './projects'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const asset = (url: string) => window.portfolioAssets?.[url] || url
declare global {
  interface Window {
    portfolioAssets?: Record<string, string>
  }
}
function shot(id: string, number: number) {
  const jpg = (id === 'otluo' && number > 0) || (id === 'andalusia' && number > 1)
  return asset('/images/' + id + number + (jpg ? '.jpg' : '.png'))
}
function Logo() {
  return (
    <a href="#home" className="brand">
      <Portrait small src={asset('/images/mohamed.webp')} />
      Mohamed Ibrahim<span>.</span>
    </a>
  )
}
function Header() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    function update() {
      const areas = ['work', 'experience', 'skills', 'contact'].filter(
        (id) =>
          (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
          innerHeight * 0.4,
      )
      setActive(
        window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
          ? 'contact'
          : areas.at(-1) || '',
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMenu(false)
      }}
    >
      <div
        className="wrap navBar"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest('a')) setMenu(false)
        }}
      >
        <Logo />
        <nav id="navigation" className={menu ? 'expanded' : ''}>
          {['Work', 'Experience', 'Skills', 'Contact'].map((name) => (
            <a
              key={name}
              href={'#' + name.toLowerCase()}
              aria-current={name.toLowerCase() === active ? 'location' : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <a className="btn cv" href={asset(cv)} download={cv.slice(1)}>
          Download CV <Download size={17} />
        </a>
        <button
          className="toggle"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="navigation"
          aria-label="Toggle navigation"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
function Phone({ id, number = 1, hero = false }: { id: string; number?: number; hero?: boolean }) {
  return (
    <div className={'phone ' + id} aria-hidden="true">
      <div>
        <img loading={hero ? 'eager' : 'lazy'} alt="" src={shot(id, number)} />
      </div>
    </div>
  )
}
function Hero({ show }: { show: (p: Project) => void }) {
  return (
    <section className="hero">
      <div className="wrap lead">
        <div className="intro">
          <div className="hello">Hi, I’m Mohamed Ibrahim ElSekely</div>
          <h1>
            Senior Flutter
            <br />
            <span>Engineer.</span>
          </h1>
          <p>
            I build Android and iOS apps and lead a team of four Flutter developers at Andalusia
            Group.
          </p>
          <div className="actions">
            <a className="btn primary" href="#work">
              View my work <ArrowDown size={18} />
            </a>
            <a className="btn secondary" href="#contact">
              Get in touch <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="social">
            <a href={github} {...external}>
              <Github /> GitHub
            </a>
            <a href={linkedin} {...external}>
              <Linkedin /> LinkedIn
            </a>
            <span>
              <MapPin /> Cairo, Egypt
            </span>
          </div>
        </div>
        <div className="art">
          <div className="stage">
            <div className="orbit" />
            <div className="orbit second" />
            <Portrait src={asset('/images/mohamed.webp')} />
            <button
              className="device back"
              aria-label="Explore Otluo"
              onClick={() => show(projects[1])}
            >
              <Phone id="otluo" number={2} hero />
            </button>
            <button
              className="device front"
              aria-label="Explore Andalusia"
              onClick={() => show(projects[0])}
            >
              <Phone id="andalusia" hero />
            </button>
            <div className="tile flutter" aria-hidden="true">
              <svg viewBox="0 0 64 78">
                <path fill="#42c7f5" d="M1 39 40 0h23L13 51zM18 56l22-22h23L30 68z" />
                <path fill="#075a9d" d="M30 44 63 77H40L18 56z" />
                <path fill="#039be5" d="m18 56 12-12 11 12-11 12z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="facts">
          <div>
            <strong>
              5<span>+</span>
            </strong>
            <span>
              Years of mobile
              <br /> development
            </span>
          </div>
          <div>
            <strong>4</strong>
            <span>
              Flutter developers
              <br /> I lead
            </span>
          </div>
          <div>
            <strong>
              500K<span>+</span>
            </strong>
            <span>
              Google Play downloads each
              <br /> for Andalusia and Otluo
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
function Icon({ p }: { p: Project }) {
  const Symbol = p.id === 'berries' ? Wrench : p.id === 'tlawaty' ? BookOpen : HeartPulse
  return p.screens ? (
    <img className="icon" loading="lazy" src={shot(p.id, 0)} alt="" />
  ) : (
    <span className="icon">
      <Symbol />
    </span>
  )
}
function Work({ show }: { show: (p: Project) => void }) {
  return (
    <section id="work" className="wrap block">
      <div className="label">Portfolio</div>
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className="grid">
        {projects.slice(0, 4).map((p) => (
          <button className={'card ' + p.id} key={p.id} onClick={() => show(p)}>
            <div>
              <Icon p={p} />
              <small>{p.type}</small>
              <h3>{p.name}</h3>
              <p>{p.intro}</p>
            </div>
            <span className="more">
              View project <ArrowUpRight size={17} />
            </span>
            <Phone id={p.id} number={p.id === 'andalusia' ? 1 : 2} />
          </button>
        ))}
      </div>
      <h3 className="sub">More projects</h3>
      {projects.slice(4).map((p) => (
        <button key={p.id} className="row" onClick={() => show(p)}>
          <Icon p={p} />
          <strong>{p.name}</strong>
          <span>{p.intro}</span>
          <ArrowUpRight size={20} />
        </button>
      ))}
    </section>
  )
}
function Details({ p, close }: { p: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(1)
  const count = p.screens || 0
  function move(inc: number) {
    setIndex((old) => ((old - 1 + inc + count) % count) + 1)
  }
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="projectTitle"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
      onKeyDown={(e) => {
        if (count && ['ArrowLeft', 'ArrowRight'].includes(e.key))
          move(e.key === 'ArrowLeft' ? -1 : 1)
      }}
    >
      <div className={'sheet ' + p.id}>
        <button aria-label="Close project" className="round dismiss" onClick={close}>
          <X />
        </button>
        <div className="sheetInner">
          {count > 0 && (
            <div className="gallery">
              <img alt={p.name + ' store preview ' + index} src={shot(p.id, index)} />
              <div>
                <button aria-label="Previous screenshot" className="round" onClick={() => move(-1)}>
                  <ChevronLeft />
                </button>
                <span aria-live="polite">
                  {index} / {count}
                </span>
                <button aria-label="Next screenshot" className="round" onClick={() => move(1)}>
                  <ChevronRight />
                </button>
              </div>
            </div>
          )}
          <article>
            <Icon p={p} />
            <h2 id="projectTitle">{p.name}</h2>
            <div className="role">{p.role}</div>
            {p.downloads && <strong className="metric">500K+ downloads on Google Play</strong>}
            {p.story.map(([title, text]) => (
              <div key={title}>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            ))}
            <div className="tags">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            {p.play && (
              <div className="actions">
                <a
                  className="btn primary"
                  href={'https://play.google.com/store/apps/details?id=' + p.play}
                  {...external}
                >
                  Google Play <ArrowUpRight size={16} />
                </a>
                {p.apple && (
                  <a
                    className="btn secondary"
                    href={'https://apps.apple.com/' + p.apple}
                    {...external}
                  >
                    App Store <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            )}
          </article>
        </div>
      </div>
    </dialog>
  )
}
const skills = [
  [
    Smartphone,
    'Mobile development',
    'Flutter, Dart, BLoC, Cubit, flavors and native integrations using Platform Channels.',
  ],
  [
    Layers,
    'Architecture',
    'Clean Architecture, modular features, dependency injection with get_it and shared packages.',
  ],
  [
    Database,
    'Data & connectivity',
    'Offline sync with SQLite, REST, GraphQL, Firebase Realtime Database and Socket.IO.',
  ],
  [
    Gauge,
    'Performance',
    'Flutter DevTools, Firebase Crashlytics, memory profiling, widget rebuilds and startup time.',
  ],
  [
    Braces,
    'Delivery & quality',
    'Git, Codemagic and store releases. I practice unit, widget and integration testing independently.',
  ],
  [
    CodeXml,
    'Technical leadership',
    'Architecture decisions, task planning, pull request reviews and mentoring four developers.',
  ],
] as const
function Background() {
  return (
    <>
      <section id="experience">
        <div className="wrap block journey">
          <div>
            <div className="label">Career</div>
            <h2>
              Experience<span>.</span>
            </h2>
            <a className="inline" href={asset(cv)} download={cv.slice(1)}>
              Download CV <Download size={17} />
            </a>
          </div>
          <div>
            {jobs.map(([name, role, date, info]) => (
              <div className="job" key={name}>
                <div>
                  <h3>{name}</h3>
                  <span>{date}</span>
                </div>
                <strong>{role}</strong>
                <p>{info}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap block" id="skills">
        <div className="label">Expertise</div>
        <h2>
          Technical skills<span>.</span>
        </h2>
        <div className="skills">
          {skills.map(([Symbol, name, details]) => (
            <div key={name}>
              <Symbol />
              <h3>{name}</h3>
              <p>{details}</p>
            </div>
          ))}
        </div>
        <div className="study">
          <GraduationCap /> <b>Bachelor of Computer Science</b> Mansoura University · 2017 – 2021
        </div>
      </section>
    </>
  )
}
function Contact() {
  const [copy, setCopy] = useState('')
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email)
      setCopy('Copied')
    } catch {
      setCopy('Select the email address to copy it manually.')
    }
    setTimeout(() => setCopy(''), 3000)
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact">
          <div>
            <div className="label">Contact</div>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <div className="address">
              <a href={'mailto:' + email}>
                <Mail size={21} />
                {email}
              </a>
              <button className="round" aria-label="Copy email address" onClick={copyAddress}>
                {copy === 'Copied' ? <Check /> : <Copy />}
              </button>
            </div>
            <span role="status">{copy}</span>
          </div>
          <div className="links">
            <a href={linkedin} {...external}>
              <Linkedin />
              LinkedIn <ArrowUpRight />
            </a>
            <a href={github} {...external}>
              <Github />
              GitHub <ArrowUpRight />
            </a>
            <a href="https://wa.me/201153680579" {...external}>
              <MessageCircle />
              WhatsApp · +20 115 368 0579 <ArrowUpRight />
            </a>
            <a href="https://wa.me/201090251984" {...external}>
              <MessageCircle />
              WhatsApp · +20 109 025 1984 <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="end">
          <span>© {new Date().getFullYear()} Mohamed Ibrahim ElSekely</span>
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
export default function App() {
  const [selected, setSelected] = useState<Project | null>(null)
  return (
    <div id="home">
      <Header />
      <main>
        <Hero show={setSelected} />
        <Work show={setSelected} />
        <Background />
      </main>
      <Contact />
      {selected && <Details p={selected} close={() => setSelected(null)} />}
    </div>
  )
}
