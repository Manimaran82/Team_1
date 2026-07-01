import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import HeroBanner from '../components/HeroBanner'
import SearchBar from '../components/SearchBar'
import SectionTitle from '../components/SectionTitle'
import TopicCard from '../components/TopicCard'
import { topics } from '../data/topics'

const Home = () => {
  const { user } = useAuth()
  const [query, setQuery] = useState('')

  const filteredTopics = useMemo(() => {
    const lowerQuery = query.toLowerCase()
    return topics.filter((topic) => topic.title.toLowerCase().includes(lowerQuery) || topic.description.toLowerCase().includes(lowerQuery))
  }, [query])

  return (
    <div className="space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <HeroBanner title="Master JavaScript The Language of the Web" subtitle="Learn from beginner to advanced with interactive lessons, code examples, projects, and interview prep built for modern developers." highlight="Premium JS learning platform" cta={{ label: 'Start Learning', to: '/topics' }} secondaryCta={{ label: 'Explore Topics', to: '/topics' }} />

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle eyebrow="Roadmap" title="Top 25 JavaScript Interview Topics" description="Search and explore the most important concepts every serious JavaScript developer should know." />
          <div className="w-full max-w-md">
            <SearchBar value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filteredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h3 className="text-2xl font-semibold text-white">Welcome back{user ? `, ${user.fullName}` : ''}</h3>
          <p className="mt-3 text-slate-400">Continue your learning streak with guided topics and curated interview questions.</p>
          <div className="mt-6 rounded-2xl border border-yellow-400/20 bg-yellow-400/10 p-4 text-sm text-yellow-300">
            Ready to level up? Pick a topic and start coding.
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h3 className="text-2xl font-semibold text-white">Why teams love JavaScript</h3>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-400">
            <p>• Runs in browsers, servers, and modern tooling ecosystems.</p>
            <p>• Excels in interactive UI and real-time product experiences.</p>
            <p>• Powers React, Node.js, and the modern web platform.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
