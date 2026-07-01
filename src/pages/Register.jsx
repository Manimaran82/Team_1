import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import HeroBanner from '../components/HeroBanner'

const Register = () => {
  const navigate = useNavigate()
  const { registerUser, storeOtp } = useAuth()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.fullName || !form.email || !form.password || !form.confirmPassword) {
      setError('Please fill all the fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000))
    registerUser(form.fullName, form.email, form.password)
    storeOtp(otp)
    setSuccess(`OTP generated successfully: ${otp}`)
    window.localStorage.setItem('jslearn_user', JSON.stringify({ ...form, isVerified: false }))
    navigate('/verify')
  }

  return (
    <div className="space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <HeroBanner title="Master JavaScript" subtitle="Create your account, verify your email, and unlock structured lessons, projects, and interview prep." highlight="Start your premium learning journey" cta={{ label: 'Explore Topics', to: '/topics' }} secondaryCta={{ label: 'View Dashboard', to: '/dashboard' }} />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-3xl font-semibold text-white">Join the platform</h2>
          <p className="mt-3 text-slate-400">Build practical JavaScript skills with guided lessons and curated interview topics.</p>
          <div className="mt-8 space-y-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">✅ Verified learning paths</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">✅ Bookmark topics and track progress</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">✅ Premium dashboard and roadmap</div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <h2 className="text-2xl font-semibold text-white">Create account</h2>
          <div className="mt-6 space-y-4">
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-yellow-400" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-yellow-400" />
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-yellow-400" />
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm Password" className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none focus:border-yellow-400" />
          </div>
          {error ? <p className="mt-4 text-sm text-rose-400">{error}</p> : null}
          {success ? <p className="mt-4 text-sm text-emerald-400">{success}</p> : null}
          <button type="submit" className="mt-6 w-full rounded-full bg-yellow-400 px-4 py-3 font-semibold text-slate-950 transition hover:scale-[1.01]">Register & Generate OTP</button>
        </form>
      </div>
    </div>
  )
}

export default Register
