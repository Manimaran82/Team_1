import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const Footer = () => (
  <footer className="border-t border-white/10 bg-slate-950/90">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
      <div>
        <div className="mb-4 flex items-center gap-3 text-lg font-semibold text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-yellow-400 text-lg font-black text-slate-950">
            JS
          </div>
          <span>JS Learn</span>
        </div>
        <p className="max-w-md text-sm leading-7 text-slate-400">
          A premium JavaScript learning platform for ambitious developers building real-world skills.
        </p>
      </div>
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Quick Links</h3>
        <ul className="space-y-2 text-sm text-slate-400">
          <li>Home</li>
          <li>Topics</li>
          <li>Dashboard</li>
          <li>About</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-yellow-400">Resources</h3>
        <div className="flex gap-3">
          <a href="https://github.com" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-yellow-400/40 hover:text-yellow-400">
            <FiGithub />
          </a>
          <a href="https://linkedin.com" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-yellow-400/40 hover:text-yellow-400">
            <FiLinkedin />
          </a>
          <a href="mailto:hello@jslearn.dev" className="rounded-full border border-white/10 p-3 text-slate-300 transition hover:border-yellow-400/40 hover:text-yellow-400">
            <FiMail />
          </a>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
