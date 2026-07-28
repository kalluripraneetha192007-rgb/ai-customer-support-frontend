import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'

const dummyMessages = [
  { id: 1, sender: 'assistant', text: 'Hello! I can help with orders, billing, or product questions.' },
  { id: 2, sender: 'user', text: 'I need help with my recent subscription charge.' },
  { id: 3, sender: 'assistant', text: 'I can look into that for you. One moment while I review the details.' },
]

export default function ChatWindow() {
  return (
    <div className="flex h-[500px] flex-col rounded-2xl border border-slate-800 bg-slate-950/70">
      <div className="border-b border-slate-800 p-4">
        <p className="text-sm font-semibold text-cyan-400">Live Support Chat</p>
        <p className="text-sm text-slate-400">Connected to AI assistant • Online</p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {dummyMessages.map((message) => (
          <MessageBubble key={message.id} sender={message.sender} text={message.text} />
        ))}
        <TypingIndicator />
      </div>
    </div>
  )
}
