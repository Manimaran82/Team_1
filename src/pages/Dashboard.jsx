import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { topics } from '../data/topics'
import ProgressBar from '../components/ProgressBar'

const Dashboard = () => {
  const { user } = useAuth()

  const completedTopics = useMemo(() => topics.filter((topic) => user?.completedTopics?.includes(topic.id)), [user])
  const bookmarkedTopics = useMemo(() => topics.filter((topic) => user?.bookmarks?.includes(topic.id)), [user])
  const progress = Math.round((completedTopics.length / topics.length) * 100)

  return (
    <div className="space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-400">Learning dashboard</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Welcome back, {user?.fullName || 'Developer'}</h1>
        <p className="mt-3 max-w-2xl text-slate-400">Track your progress, revisit your bookmarks, and continue advancing through the JavaScript roadmap.</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">Learning Progress</h2>
            <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-sm font-medium text-yellow-300">{completedTopics.length}/{topics.length} completed</span>
          </div>
          <ProgressBar value={progress} label="Roadmap Completion" />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">Completed</p>
              <p className="mt-2 text-2xl font-semibold text-white">{completedTopics.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">Bookmarks</p>
              <p className="mt-2 text-2xl font-semibold text-white">{bookmarkedTopics.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">Recent Activity</p>
              <p className="mt-2 text-2xl font-semibold text-white">{user?.recentActivity?.length || 0}</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Achievements</h2>
          <div className="mt-6 space-y-4 text-sm text-slate-400">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">🏅 Beginner Explorer</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">⚡ Async Specialist</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">🌐 Web Master</div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Completed Topics</h2>
          <ul className="mt-6 space-y-3 text-slate-400">
            {completedTopics.length ? completedTopics.map((topic) => <li key={topic.id}>• {topic.title}</li>) : <li>No completed topics yet.</li>}
          </ul>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Bookmarks</h2>
          <ul className="mt-6 space-y-3 text-slate-400">
            {bookmarkedTopics.length ? bookmarkedTopics.map((topic) => <li key={topic.id}>• {topic.title}</li>) : <li>No bookmarked topics yet.</li>}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
