const conversations = [
  { id: 1, customer: 'Mina Patel', topic: 'Refund request', status: 'Resolved', time: '12 min ago' },
  { id: 2, customer: 'Jordan Lee', topic: 'Plan upgrade', status: 'In progress', time: '1 hr ago' },
  { id: 3, customer: 'Alicia Gomez', topic: 'Billing issue', status: 'Escalated', time: 'Today' },
]

export default function ConversationHistoryPage() {
  return (
    <section className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">History</p>
        <h1 className="text-3xl font-semibold text-white">Recent conversations</h1>
      </div>

      <div className="space-y-3">
        {conversations.map((item) => (
          <div key={item.id} className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-medium text-white">{item.customer}</p>
              <p className="text-sm text-slate-400">{item.topic}</p>
            </div>
            <div className="mt-2 flex items-center gap-3 sm:mt-0">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">{item.status}</span>
              <span className="text-sm text-slate-500">{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
