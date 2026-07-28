export default function SupportPage() {
  return (
    <section className="space-y-5">
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-400">Support Center</p>
        <h1 className="text-3xl font-semibold text-white">Assist customers with a ready-made interface.</h1>
        <p className="max-w-2xl text-slate-300">
          Use this page as the foundation for tickets, chat widgets, FAQs, and AI-generated responses.
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
        <h2 className="mb-2 text-xl font-semibold text-white">Incoming Requests</h2>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>• Billing inquiry from a returning customer</li>
          <li>• Product guidance request for onboarding</li>
          <li>• Priority escalation from a premium account</li>
        </ul>
      </div>
    </section>
  )
}
