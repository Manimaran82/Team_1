const SearchBar = ({ value, onChange, placeholder = 'Search topics...' }) => (
  <label className="flex items-center gap-3 rounded-full border border-white/10 bg-slate-900/80 px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl">
    <span className="text-lg text-yellow-400">⌕</span>
    <input
      value={value}
      onChange={onChange}
      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
      placeholder={placeholder}
    />
  </label>
)

export default SearchBar
