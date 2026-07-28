const settings = [
  { title: 'Notification preferences', detail: 'Email + Slack updates' },
  { title: 'Assistant tone', detail: 'Friendly and concise' },
  { title: 'Knowledge base sync', detail: 'Every 30 minutes' },
]

export default function SettingsPage() {
  return (
    <section className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Settings</p>
        <h1 className="text-3xl font-semibold text-white">Configuration</h1>
      </div>

      <div className="space-y-3">
        {settings.map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <p className="font-medium text-white">{item.title}</p>
            <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
