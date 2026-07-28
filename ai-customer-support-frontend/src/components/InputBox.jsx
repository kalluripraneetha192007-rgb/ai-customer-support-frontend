export default function InputBox() {
  return (
    <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
      <input
        type="text"
        placeholder="Type your message..."
        className="flex-1 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
      />
      <button className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
        Send
      </button>
    </div>
  )
}
