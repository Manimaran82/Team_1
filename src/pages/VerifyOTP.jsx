import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OTPInput from '../components/OTPInput'
import { useAuth } from '../context/AuthContext'

const VerifyOTP = () => {
  const navigate = useNavigate()
  const { user, verifyOtp, otp } = useAuth()
  const [message, setMessage] = useState('')
  const [countdown, setCountdown] = useState(120)

  useEffect(() => {
    if (!user) {
      navigate('/register')
      return
    }
    const timer = setInterval(() => setCountdown((prev) => (prev > 0 ? prev - 1 : 0)), 1000)
    return () => clearInterval(timer)
  }, [navigate, user])

  const handleVerify = (enteredOtp) => {
    const success = verifyOtp(enteredOtp)
    if (success) {
      setMessage('Verification successful. Redirecting...')
      setTimeout(() => navigate('/'), 800)
    } else {
      setMessage('Invalid OTP. Please try again.')
    }
  }

  const handleResend = () => {
    const newOtp = String(Math.floor(100000 + Math.random() * 900000))
    window.localStorage.setItem('jslearn_otp', newOtp)
    setCountdown(120)
    setMessage(`A new OTP was generated: ${newOtp}`)
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-400">Secure access</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Verify your email</h1>
        <p className="mt-3 text-slate-400">We sent a six-digit OTP to <span className="text-white">{user?.email}</span>.</p>
        <div className="mt-8 flex justify-center">
          <OTPInput onComplete={handleVerify} />
        </div>
        <div className="mt-6 text-center text-sm text-slate-400">Code expires in {countdown}s</div>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <button onClick={handleResend} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white">Resend OTP</button>
          <button onClick={() => navigate('/register')} className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-medium text-yellow-300">Back</button>
        </div>
        {message ? <p className={`mt-6 text-center text-sm ${message.includes('successful') ? 'text-emerald-400' : 'text-rose-400'}`}>{message}</p> : null}
        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-sm text-slate-400">Development note: OTP is stored locally for demo purposes. Current code: <span className="font-semibold text-yellow-400">{otp}</span></div>
      </div>
    </div>
  )
}

export default VerifyOTP
