import { Link } from 'react-router-dom'
import { FiCode, FiCpu, FiZap } from 'react-icons/fi'

const HeroBanner = ({ title, subtitle, cta, secondaryCta, highlight }) => (
  <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-6 py-16 shadow-[0_30px_120px_rgba(0,0,0,0.35)] sm:px-10 lg:px-16 lg:py-20">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(247,223,30,0.2),_transparent_40%)]" />
    <div className="absolute right-[-8%] top-[-8%] h-56 w-56 rounded-full bg-yellow-400/20 blur-3xl" />
    <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="mb-5 inline-flex items-center rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-300">
          <FiZap className="mr-2" /> {highlight}
        </p>
        <h1 className="max-w-2xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">{subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          {cta ? (
            <Link to={cta.to} className="rounded-full bg-yellow-400 px-6 py-3 font-semibold text-slate-950 transition hover:scale-[1.02]">
              {cta.label}
            </Link>
          ) : null}
          {secondaryCta ? (
            <Link to={secondaryCta.to} className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              {secondaryCta.label}
            </Link>
          ) : null}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 text-xl text-yellow-400"><FiZap /></div>
            <h3 className="font-semibold text-white">Fast Learning</h3>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 text-xl text-yellow-400"><FiCpu /></div>
            <h3 className="font-semibold text-white">Beginner to Advanced</h3>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 text-xl text-yellow-400"><FiCode /></div>
            <h3 className="font-semibold text-white">Developer Friendly</h3>
          </div>
        </div>
      </div>
      <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
        <div className="absolute h-72 w-72 rounded-full bg-yellow-400/20 blur-3xl" />
        <div className="relative w-full rounded-[2rem] border border-white/10 bg-slate-900/70 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-500" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Editor</p>
                <p className="font-semibold text-white">index.js</p>
              </div>
              <div className="rounded-full bg-yellow-400/15 px-3 py-1 text-sm font-medium text-yellow-400">Live</div>
            </div>
            <pre className="overflow-x-auto text-sm leading-7 text-slate-300">
              <code>{`const greet = (name) => {\n  return \`Hello ${name}\`;\n};\n\nconsole.log(greet("Developer"));`}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default HeroBanner
