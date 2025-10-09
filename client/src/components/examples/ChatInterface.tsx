import ChatInterface from '../ChatInterface'

export default function ChatInterfaceExample() {
  return (
    <div className="max-w-4xl mx-auto">
      <ChatInterface sessionType="ai" sessionCost={29} />
    </div>
  )
}
