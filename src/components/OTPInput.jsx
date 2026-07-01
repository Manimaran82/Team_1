import { useEffect, useRef, useState } from 'react'

const OTPInput = ({ length = 6, onComplete }) => {
  const [otp, setOtp] = useState(new Array(length).fill(''))
  const inputs = useRef([])

  useEffect(() => {
    inputs.current[0]?.focus()
  }, [])

  const handleChange = (index, value) => {
    if (!/\d/.test(value) && value !== '') return
    const updated = [...otp]
    updated[index] = value
    setOtp(updated)
    if (value && index < length - 1) {
      inputs.current[index + 1]?.focus()
    }
    if (updated.every((digit) => digit !== '')) {
      onComplete(updated.join(''))
    }
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      const updated = [...otp]
      updated[index - 1] = ''
      setOtp(updated)
      inputs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (event) => {
    const pasted = event.clipboardData.getData('text').trim()
    if (!/^\d+$/.test(pasted)) return
    const digits = pasted.slice(0, length).split('')
    const updated = new Array(length).fill('')
    digits.forEach((digit, index) => {
      updated[index] = digit
    })
    setOtp(updated)
    onComplete(updated.join(''))
  }

  return (
    <div className="flex gap-3" onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputs.current[index] = element
          }}
          value={digit}
          maxLength="1"
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          className="h-14 w-12 rounded-2xl border border-white/10 bg-slate-950/80 text-center text-xl font-semibold text-white outline-none focus:border-yellow-400"
        />
      ))}
    </div>
  )
}

export default OTPInput
