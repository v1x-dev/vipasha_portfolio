import { useEffect, useState } from 'react'
import { ME, STATS, WHAT, SKILLS, EDUCATION, EXPERIENCE, PROJECTS as LOCAL_PROJECTS } from './data'

const API = import.meta.env.VITE_API_URL || ''
const NAV = [['Home', 'home'], ['About me', 'about'], ['Resume', 'resume'], ['Portfolio', 'portfolio'], ['Contact', 'contact']]

const Page = ({ id, title, children }) => (
  <section id={id} className="relative rounded bg-neutral-200 px-[5vw] py-14 shadow-lg">
    <h2 className="mx-auto mb-6 w-fit border-2 border-neutral-400 px-6 py-1 text-2xl font-black uppercase tracking-[.2em] md:px-10 md:text-4xl">{title}</h2>
    {children}
  </section>
)

const Chips = ({ items }) => (
  <div className="mb-4 flex flex-wrap gap-2">
    {items.map((x) => <span key={x} className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-bold text-lime">{x}</span>)}
  </div>
)

function Sidebar() {
  return (
    <aside className="fixed inset-x-0 top-0 z-20 flex h-14 items-center bg-lime md:inset-y-0 md:right-auto md:h-auto md:w-32 md:flex-col md:items-stretch">
      <div className="hidden h-32 overflow-hidden bg-neutral-400 md:block">
        <img src={ME.photo} alt="" className="h-full w-full object-cover object-top" />
      </div>
      <nav className="flex w-full overflow-x-auto px-2 md:flex-col md:px-0 md:pl-4 md:pt-8">
        {NAV.map(([label, id]) => (
          <a key={id} href={`#${id}`} className="whitespace-nowrap px-2 py-2 text-[11px] font-extrabold uppercase tracking-wider hover:underline md:px-0">{label}</a>
        ))}
      </nav>
    </aside>
  )
}

function Hero() {
  const social = [['in', ME.linkedin], ['gh', ME.github], ['@', `mailto:${ME.email}`]]
  return (
    <section id="home" className="relative grid min-h-[520px] overflow-hidden rounded bg-white shadow-lg md:grid-cols-2">
      <div className="order-2 self-center px-[6vw] py-10 md:order-1 md:py-14">
        <p className="text-2xl font-extrabold tracking-widest md:text-3xl">HI THERE!</p>
        <h1 className="my-1 text-4xl font-black leading-tight text-limed md:text-5xl lg:text-6xl"><span className="text-black">I’M </span>{ME.name}</h1>
        <span className="inline-block bg-lime px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider">{ME.role}</span>
        <p className="my-5 max-w-md text-neutral-600">{ME.intro}</p>
        <a href={ME.resume} download className="inline-block rounded-full bg-lime px-7 py-3 text-sm font-extrabold hover:-translate-y-0.5">DOWNLOAD RESUME</a>
      </div>
      <div className="order-1 flex items-end justify-center pt-5 md:order-2 md:pt-0">
        <img src={ME.photo} alt={ME.name} className="w-[72%] max-w-md md:w-full" />
      </div>
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-lime p-1.5 md:inset-y-1/2 md:left-auto md:right-3 md:h-fit md:translate-x-0 md:-translate-y-1/2 md:flex-col">
        {social.map(([t, href]) => (
          <a key={t} href={href} target="_blank" rel="noreferrer" className="grid h-7 w-7 place-items-center rounded-full bg-white text-[10px] font-extrabold">{t}</a>
        ))}
      </div>
    </section>
  )
}

const About = () => (
  <Page id="about" title="About Me">
    <p className="mb-6 max-w-3xl text-neutral-600">I’m <b className="text-black">{ME.name}</b>, UI/UX Designer & Full Stack Developer. {ME.intro}</p>
    <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
      <div className="grid grid-cols-2 gap-5 rounded bg-neutral-900 p-6 text-white">
        {STATS.map(([n, l]) => (
          <div key={l}><b className="block text-4xl leading-tight text-lime">{n}</b><span className="text-[11px] uppercase tracking-wider text-neutral-400">{l}</span></div>
        ))}
      </div>
      <div>
        <h3 className="mb-3 text-lg font-bold">What I Do</h3>
        {WHAT.map(([t, d]) => <div key={t} className="border-b border-neutral-300 py-2.5"><b>{t}</b><small className="block text-neutral-600">{d}</small></div>)}
      </div>
    </div>
  </Page>
)

const Heading = ({ children }) => <h3 className="mb-3 mt-1 inline-block border-b-4 border-lime pb-1 text-lg font-bold text-limed">{children}</h3>

const Resume = () => (
  <Page id="resume" title="Resume">
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <Heading>Education</Heading>
        <div className="mb-5"><b>{EDUCATION.degree}</b><small className="block text-neutral-600">{EDUCATION.place}</small></div>
        <Heading>Experience</Heading>
        {EXPERIENCE.map(([t, d]) => <div key={t} className="mb-3"><b>{t}</b><small className="block text-neutral-600">{d}</small></div>)}
      </div>
      <div>
        {Object.entries(SKILLS).map(([k, v]) => <div key={k}><Heading>{k}</Heading><Chips items={v} /></div>)}
      </div>
    </div>
    <div className="mt-4 text-center">
      <a href={ME.resume} download className="inline-block rounded-full bg-neutral-900 px-7 py-3 text-sm font-extrabold text-lime">DOWNLOAD RESUME</a>
    </div>
  </Page>
)

function Portfolio() {
  const [projects, setProjects] = useState(LOCAL_PROJECTS)
  const [filter, setFilter] = useState('All')

  // Load projects from MongoDB; keep local data if the API is unavailable
  useEffect(() => {
    fetch(`${API}/api/projects`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => d.length && setProjects(d))
      .catch(() => {})
  }, [])

  const cats = ['All', ...new Set(projects.map((p) => p.cat))]
  return (
    <Page id="portfolio" title="Portfolio">
      <div className="mb-5 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setFilter(c)} className={`rounded-full px-4 py-1.5 text-sm font-bold ${filter === c ? 'bg-lime' : 'text-neutral-600'}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.filter((p) => filter === 'All' || p.cat === filter).map((p) => (
          <article key={p.title} className="overflow-hidden rounded bg-white shadow">
            {p.video
              ? <video src={p.video} controls playsInline preload="metadata" aria-label={`${p.title} preview`} className="h-44 w-full bg-neutral-900 object-contain" />
              : p.img
                ? <img src={p.img} alt={p.title} className={`w-full bg-neutral-900 ${p.tall ? 'h-44 object-cover object-top' : ''}`} />
                : <div className="h-28 bg-gradient-to-br from-neutral-900 via-lime/40 to-lime" />}
            <div className="p-4"><b>{p.title}</b><p className="text-sm text-neutral-600">{p.desc}</p>  {p.github && (
    <a
      href={p.github}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-block rounded bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-700"
    >
      View on GitHub ↗
    </a>
  )}</div>
          </article>
        ))}
      </div>
    </Page>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('') // '' | sending | sent | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const r = await fetch(`${API}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!r.ok) throw new Error()
      setStatus('sent'); setForm({ name: '', email: '', message: '' })
    } catch { setStatus('error') }
  }

  const input = 'mb-3 w-full rounded border border-neutral-400 bg-white p-3'
  return (
    <Page id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={submit}>
          <input className={input} placeholder="Your name" required value={form.name} onChange={set('name')} />
          <input className={input} type="email" placeholder="Email" required value={form.email} onChange={set('email')} />
          <textarea className={input} rows="4" placeholder="Message" required value={form.message} onChange={set('message')} />
          <button disabled={status === 'sending'} className="rounded-full bg-lime px-7 py-3 text-sm font-extrabold disabled:opacity-60">{status === 'sending' ? 'SENDING…' : 'SEND MESSAGE'}</button>
          {status === 'sent' && <p className="mt-3 font-bold text-limed">Thanks! Your message was sent.</p>}
          {status === 'error' && <p className="mt-3 font-bold text-red-600">Something went wrong. Please try again or email me directly.</p>}
        </form>
        <div>
          <h3 className="mb-3 text-lg font-bold">Find me on</h3>
          {[['LinkedIn →', ME.linkedin], ['GitHub →', ME.github], [ME.email, `mailto:${ME.email}`]].map(([t, href]) => (
            <div key={t} className="border-b border-neutral-300 py-2.5"><a href={href} target="_blank" rel="noreferrer" className="font-bold hover:underline">{t}</a></div>
          ))}
        </div>
      </div>
    </Page>
  )
}

export default function App() {
  return (
    <>
      <Sidebar />
      <main className="space-y-5 p-3 pt-[4.5rem] md:ml-32 md:p-5">
        <Hero /><About /><Resume /><Portfolio /><Contact />
        <footer className="py-3 text-center text-xs text-neutral-600">© 2026 {ME.name}</footer>
      </main>
    </>
  )
}
