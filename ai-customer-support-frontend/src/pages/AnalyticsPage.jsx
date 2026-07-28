const metrics = [
  { label: 'Response Time', value: '1.8 min' },
  { label: 'Resolution Rate', value: '94%' },
  { label: 'Satisfaction', value: '4.8/5' },
]

export default function AnalyticsPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Analytics</p>
        <h1 className="text-3xl font-semibold text-white">Support performance snapshot</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
            <p className="text-sm text-slate-400">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
        <h2 className="text-xl font-semibold text-white">Weekly trends</h2>
        <p className="mt-2 text-sm text-slate-400">Ticket volume is trending up by 12% compared with last week.</p>
      </div>
    </section>
  )
}
