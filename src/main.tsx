import { Analytics } from '@vercel/analytics/react'
import { useRef, useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const URL_ = import.meta.env.VITE_SUPABASE_URL as string
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'empty'>('idle')
  const busy = useRef(false) // blocks a second submit in the same tick, before the button re-renders as disabled

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('website')) return // honeypot: real people leave this hidden field empty
    if (busy.current) return
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !message) { setStatus('empty'); return } // "required" accepts spaces only
    busy.current = true
    setStatus('sending')
    try {
      const res = await fetch(`${URL_}/rest/v1/portfolio_messages`, {
        method: 'POST',
        headers: {
          apikey: KEY,
          Authorization: `Bearer ${KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      busy.current = false
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h2>Say hello</h2>
      <label>Name<input name="name" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" required maxLength={200} /></label>
      <label>Message<textarea name="message" required maxLength={2000} rows={4} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send'}</button>
      <p role="status">
        {status === 'sent' && 'Thanks, your message reached me.'}
        {status === 'empty' && 'Please fill in your name and a message.'}
        {status === 'error' && 'My message service is not answering right now. Please email me instead (address above).'}
      </p>
    </form>
  )
}

function Work() {
  return (
    <section>
      <h2>Work</h2>
      <h3>BulkAroma Price Intelligence</h3>
      <p>
        Staff at BulkAroma were checking prices of raw perfume chemicals on three supplier websites by hand,
        converting each to INR and comparing one chemical at a time. I built a site that does the comparison for the
        person buying the chemicals, and it shows the total cost for the quantity needed, not just the price per 100g.
      </p>
      <ul className="stats" aria-label="BulkAroma Price Intelligence in numbers">
        <li><strong>3</strong> supplier sites compared</li>
        <li><strong>1,884</strong> materials</li>
        <li><strong>2,472</strong> supplier products</li>
        <li><strong>15,086</strong> size variants</li>
        <li><strong>354</strong> materials found at more than one supplier</li>
      </ul>
      <figure>
        <a href="/work/bulkaroma-best-value.png" target="_blank" rel="noopener noreferrer" aria-label="Open the screenshot full size">
        <img
          src="/work/bulkaroma-best-value.png"
          width="1265"
          height="405"
          loading="lazy"
          alt="Best value card for 750g of benzyl salicylate: Fraterworks, 2 packs of 500g, about 11,054 rupees, with 250g excess."
        />
        </a>
        <figcaption>Buying 750g of benzyl salicylate: the site picks Fraterworks and shows 2 packs of 500g, 250g left over. Tap the image to see it full size.</figcaption>
      </figure>
      <p className="links">
        <a href="https://priceintelligence-pi.vercel.app" target="_blank" rel="noopener noreferrer">Live demo</a>
        <a href="https://github.com/50tan/BulkAroma" target="_blank" rel="noopener noreferrer">Code on GitHub</a>
      </p>
    </section>
  )
}

function App() {
  return (
    <main>
      <h1>Goje Tanishq</h1>
      <p className="lead">I turn messy real-world data problems into working web apps.</p>
      <nav className="links" aria-label="Profiles">
        <a href="https://www.linkedin.com/in/gojetanishq" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/50tan" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">CV</a>
        <a href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ2s-BQb-ZW-T-iR1HpA4FDZZ8C0FxAFy7n8IzXQmfTIpWCzYcOP_5KTZ3yq6R0-7u5Ag9VVJRmd" target="_blank" rel="noopener noreferrer">Book a call</a>
      </nav>
      <section>
        <h2>About</h2>
        <p>
          I'm a third-year B.Tech CSE (AI/ML) student in India. I build full-stack apps and ship them live, and I check
          the results by hand instead of trusting them blindly.
        </p>
        <ul className="skills" aria-label="Skills">
          <li>React</li><li>TypeScript</li><li>Python</li><li>Supabase</li><li>Vercel</li>
        </ul>
      </section>
      <Work />
      <section>
        <h2>Writing and capstone</h2>
        <p>
          My FlyRank machine learning capstone on picking which pages to refresh is written up as a short paper.
          Later posts will go here.
        </p>
        <p className="links">
          <a href="https://50tan.github.io/FlyRank-ML/" target="_blank" rel="noopener noreferrer">Read the paper</a>
        </p>
      </section>
      <p>
        Prefer email? <a href="mailto:9c.gojetanishq@gmail.com">9c.gojetanishq@gmail.com</a>
      </p>
      <ContactForm />
      <footer>
        <small>© Goje Tanishq</small>
      </footer>
      <Analytics />
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
