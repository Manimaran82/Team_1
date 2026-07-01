import HeroBanner from '../components/HeroBanner'
import SectionTitle from '../components/SectionTitle'

const About = () => (
  <div className="space-y-10 px-4 py-8 sm:px-6 lg:px-8">
    <HeroBanner title="About JS Learn" subtitle="We combine premium design, rigorous content, and hands-on learning for the next generation of JavaScript developers." highlight="Built for modern developers" cta={{ label: 'View Topics', to: '/topics' }} secondaryCta={{ label: 'Contact Us', to: '/contact' }} />
    <section className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <SectionTitle eyebrow="Mission" title="Teach JavaScript with clarity and depth" description="The mission is to make complex JavaScript concepts approachable through visual structure, memorable examples, and practical habits." />
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <SectionTitle eyebrow="Vision" title="Create developer confidence at scale" description="We want every learner to leave with the ability to build, reason about, and interview with JavaScript effectively." />
      </div>
    </section>
    <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
      <SectionTitle eyebrow="Platform stats" title="Built for ambition" />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
          <p className="text-3xl font-semibold text-white">25</p>
          <p className="mt-2 text-slate-400">Core topics</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
          <p className="text-3xl font-semibold text-white">100%</p>
          <p className="mt-2 text-slate-400">Responsive</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
          <p className="text-3xl font-semibold text-white">24/7</p>
          <p className="mt-2 text-slate-400">Learning access</p>
        </div>
      </div>
    </section>
  </div>
)

export default About
