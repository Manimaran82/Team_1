import { useState } from 'react'
import HeroBanner from '../components/HeroBanner'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const stored = JSON.parse(localStorage.getItem('jslearn_contact_messages') || '[]')
    stored.push({ ...form, id: Date.now() })
    localStorage.setItem('jslearn_contact_messages', JSON.stringify(stored))
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <HeroBanner title="Contact the team" subtitle="Need support, sponsorship, or a collaboration idea? Reach out and we’ll respond quickly." highlight="Let’s build together" cta={{ label: 'Join Platform', to: '/register' }} secondaryCta={{ label: 'Explore Topics', to: '/topics' }} />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Support & inquiries</h2>
          <p className="mt-3 text-slate-400">We support learners, educators, and teams leveling up with JavaScript.</p>
          <div className="mt-8 space-y-4 text-sm text-slate-400">
            <p>📧 hello@jslearn.dev</p>
            <p>🌐 github.com</p>
            <p>💼 linkedin.com</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <div className="space-y-4">
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-yellow-400" />
            <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-yellow-400" />
            <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Message" rows="6" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-yellow-400" />
          </div>
          <button type="submit" className="mt-6 rounded-full bg-yellow-400 px-5 py-3 font-semibold text-slate-950">Send Message</button>
          {submitted ? <p className="mt-4 text-sm text-emerald-400">Message stored successfully.</p> : null}
        </form>
      </div>
    </div>
  )
}

export default Contact
