export default function Toast({ title, message }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-2xl border border-emerald-500/20 bg-slate-900/95 px-4 py-3 shadow-xl">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  )
}
