const Loader = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 shadow-[0_0_80px_rgba(247,223,30,0.18)] backdrop-blur-xl">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-yellow-400/30 border-t-yellow-400" />
      <p className="text-sm font-medium text-slate-300">Preparing your learning journey...</p>
    </div>
  </div>
)

export default Loader
