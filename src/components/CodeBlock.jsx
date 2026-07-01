import { useState } from 'react'

const CodeBlock = ({ code, language = 'javascript' }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950/90">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-sm text-slate-400">
        <span>{language}</span>
        <button onClick={handleCopy} className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-300 transition hover:border-yellow-400/40 hover:text-yellow-400">
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-7 text-slate-300"><code>{code}</code></pre>
    </div>
  )
}

export default CodeBlock
