import { Link } from 'react-router-dom'

const highlights = [
  { title: 'Instant answers', text: 'Resolve common requests with a conversational assistant.' },
  { title: 'Smart routing', text: 'Escalate urgent issues to the right queue automatically.' },
  { title: 'Clear insights', text: 'Track response performance and customer sentiment at a glance.' },
]

export default function HomePage() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-slate-900 p-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">AI Customer Support Assistant</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Deliver fast, human-like support from one polished workspace.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          Create clear conversations, monitor performance, and streamline every support interaction with a modular UI designed for scale.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/chat" className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 transition hover:bg-cyan-400">
            Open Chat
          </Link>
          <Link to="/analytics" className="rounded-lg border border-slate-700 px-4 py-2 font-medium text-slate-200 transition hover:bg-slate-800">
            View Analytics
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <h2 className="mb-2 text-lg font-semibold text-white">{item.title}</h2>
            <p className="text-sm text-slate-400">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
