import { Link } from 'react-router-dom'

const TopicCard = ({ topic }) => (
  <article className="group rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-yellow-400/30 hover:shadow-[0_25px_90px_rgba(247,223,30,0.18)]">
    <div className="mb-4 flex items-center justify-between">
      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-400">#{topic.id}</span>
      <span className={`rounded-full px-3 py-1 text-sm font-medium ${topic.difficulty === 'Advanced' ? 'bg-rose-500/15 text-rose-300' : topic.difficulty === 'Intermediate' ? 'bg-sky-500/15 text-sky-300' : 'bg-emerald-500/15 text-emerald-300'}`}>
        {topic.difficulty}
      </span>
    </div>
    <div className="mb-4 text-4xl">{topic.image}</div>
    <h3 className="text-xl font-semibold text-white">{topic.title}</h3>
    <p className="mt-3 text-sm leading-7 text-slate-400">{topic.description}</p>
    <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
      <span>{topic.readingTime}</span>
      <Link to={`/topics/${topic.id}`} className="font-semibold text-yellow-400 transition group-hover:translate-x-1">
        Learn More →
      </Link>
    </div>
  </article>
)

export default TopicCard
