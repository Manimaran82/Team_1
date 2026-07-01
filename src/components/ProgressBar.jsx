const ProgressBar = ({ value, label }) => (
  <div>
    <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
      <span>{label}</span>
      <span className="text-white">{value}%</span>
    </div>
    <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
      <div className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 transition-all" style={{ width: `${value}%` }} />
    </div>
  </div>
)

export default ProgressBar
