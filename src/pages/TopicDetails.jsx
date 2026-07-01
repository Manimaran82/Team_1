import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'
import { topics } from '../data/topics'
import { useAuth } from '../context/AuthContext'

const TopicDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, toggleBookmark, markTopicComplete } = useAuth()
  const topic = useMemo(() => topics.find((entry) => entry.id === Number(id)), [id])

  if (!topic) {
    return (
      <div className="px-4 py-10 text-center text-slate-400 sm:px-6 lg:px-8">
        <p className="text-2xl font-semibold text-white">Topic not found.</p>
        <button onClick={() => navigate('/topics')} className="mt-6 rounded-full bg-yellow-400 px-5 py-3 font-semibold text-slate-950">Back to topics</button>
      </div>
    )
  }

  const isBookmarked = user?.bookmarks?.includes(topic.id)
  const isCompleted = user?.completedTopics?.includes(topic.id)

  return (
    <div className="space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <div className="grid gap-8 p-8 lg:grid-cols-[1fr_0.8fr] lg:p-12">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <Link to="/" className="text-yellow-400">Home</Link>
              <span>/</span>
              <Link to="/topics" className="text-yellow-400">Topics</Link>
              <span>/</span>
              <span>{topic.title}</span>
            </div>
            <div className="mb-6 inline-flex items-center rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-sm font-medium text-yellow-300">
              {topic.difficulty} • {topic.readingTime}
            </div>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">{topic.title}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">{topic.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => toggleBookmark(topic.id)} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white">{isBookmarked ? '★ Bookmarked' : '☆ Bookmark'}</button>
              <button onClick={() => markTopicComplete(topic.id)} className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-semibold text-slate-950">{isCompleted ? 'Completed' : 'Mark as Complete'}</button>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 text-center text-8xl">{topic.image}</div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Definition</h2>
            <p className="mt-4 text-slate-400">{topic.definition}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Why It Exists</h2>
            <p className="mt-4 text-slate-400">{topic.realWorldExample}</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Syntax</h2>
            <div className="mt-4"><CodeBlock code={topic.syntax} /></div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Code Example</h2>
            <div className="mt-4"><CodeBlock code={topic.example} /></div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Output</h2>
            <p className="mt-4 text-slate-400">{topic.output}</p>
          </div>
        </section>
        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Advantages</h2>
            <ul className="mt-4 space-y-2 text-slate-400">
              {topic.advantages.map((advantage) => <li key={advantage}>• {advantage}</li>)}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Disadvantages</h2>
            <ul className="mt-4 space-y-2 text-slate-400">
              {topic.disadvantages.map((disadvantage) => <li key={disadvantage}>• {disadvantage}</li>)}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Best Practices</h2>
            <ul className="mt-4 space-y-2 text-slate-400">
              {topic.bestPractices.map((practice) => <li key={practice}>• {practice}</li>)}
            </ul>
          </div>
        </aside>
      </div>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-white">Interview Questions</h2>
        <ul className="mt-4 space-y-3 text-slate-400">
          {topic.interviewQuestions.map((question) => <li key={question}>• {question}</li>)}
        </ul>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <h2 className="text-2xl font-semibold text-white">Summary</h2>
        <p className="mt-4 text-slate-400">{topic.summary}</p>
      </section>

      <div className="flex flex-wrap justify-between gap-4">
        <button onClick={() => navigate('/topics')} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white">← Back</button>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/topics/${Math.max(1, Number(id) - 1)}`)} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white">Previous</button>
          <button onClick={() => navigate(`/topics/${Math.min(topics.length, Number(id) + 1)}`)} className="rounded-full bg-yellow-400 px-5 py-3 font-semibold text-slate-950">Next</button>
        </div>
      </div>
    </div>
  )
}

export default TopicDetails
