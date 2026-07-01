const FeatureCard = ({ title, description, icon }) => (
  <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400/15 text-2xl text-yellow-400">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
  </div>
)

export default FeatureCard
