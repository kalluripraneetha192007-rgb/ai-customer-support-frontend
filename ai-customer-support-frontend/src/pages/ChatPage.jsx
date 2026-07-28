import ChatWindow from '../components/ChatWindow'
import InputBox from '../components/InputBox'
import Toast from '../components/Toast'

export default function ChatPage() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Chat</p>
          <h1 className="text-3xl font-semibold text-white">Customer support workspace</h1>
        </div>
        <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
          Active session
        </div>
      </div>

      <ChatWindow />
      <InputBox />
      <Toast title="New reply ready" message="The assistant just generated a helpful response." />
    </section>
  )
}
