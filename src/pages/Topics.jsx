import { useMemo, useState } from 'react'
import HeroBanner from '../components/HeroBanner'
import SearchBar from '../components/SearchBar'
import SectionTitle from '../components/SectionTitle'
import TopicCard from '../components/TopicCard'
import { topics } from '../data/topics'

const Topics = () => {
  const [query, setQuery] = useState('')

  const filteredTopics = useMemo(() => {
    const lowerQuery = query.toLowerCase()
    return topics.filter((topic) => topic.title.toLowerCase().includes(lowerQuery) || topic.description.toLowerCase().includes(lowerQuery))
  }, [query])

  return (
    <div className="space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <HeroBanner title="JavaScript Topics" subtitle="Explore carefully curated lessons from the fundamentals to the most advanced browser and async patterns." highlight="Structured learning path" cta={{ label: 'Start Building', to: '/topics' }} secondaryCta={{ label: 'Learn About', to: '/about' }} />
      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle eyebrow="Catalog" title="Every essential topic" description="Browse 25 high-impact concepts designed for interview prep, practical development, and deeper understanding." />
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
    </div>
  )
}

export default Topics
