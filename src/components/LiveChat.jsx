import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'agent',
    name: 'Support Agent',
    message: 'Hello! Welcome to our customer support. How can I assist you today?',
    timestamp: new Date(),
  },
]

const QUICK_REPLIES = [
  'Product Information',
  'Order Status',
  'Shipping & Delivery',
  'Returns & Refunds',
  'Payment Issues',
  'Technical Support',
]

export default function LiveChat({ isOpen, onClose }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const simulateAgentResponse = (userMessage) => {
    setIsTyping(true)
    
    setTimeout(() => {
      let response = ''
      const lowerMessage = userMessage.toLowerCase()
      
      if (lowerMessage.includes('product') || lowerMessage.includes('item')) {
        response = 'I can help you with product information! You can browse our catalog by category, use filters to find specific items, or search by name. Would you like to know about a specific product?'
      } else if (lowerMessage.includes('order') || lowerMessage.includes('purchase')) {
        response = 'For order inquiries, please provide your order number. You can also check your order status in your account dashboard. Is there a specific order you need help with?'
      } else if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery')) {
        response = 'We offer fast and reliable shipping! Standard delivery takes 3-5 business days, and express delivery is available for 1-2 business days. Free shipping is available on orders over $50. Would you like to know more?'
      } else if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
        response = 'We have a 30-day return policy. Items must be in original condition with tags attached. You can initiate a return through your account or contact us with your order number. Need help with a specific return?'
      } else if (lowerMessage.includes('payment') || lowerMessage.includes('card') || lowerMessage.includes('pay')) {
        response = 'We accept all major credit cards, PayPal, and bank transfers. All transactions are secure and encrypted. If you\'re experiencing payment issues, please check your card details or try an alternative payment method.'
      } else if (lowerMessage.includes('technical') || lowerMessage.includes('website') || lowerMessage.includes('bug')) {
        response = 'I\'m here to help with technical issues! Please describe the problem you\'re experiencing, and I\'ll do my best to assist you. You can also try clearing your browser cache or using a different browser.'
      } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        response = 'Hello! I\'m here to help you with any questions about our products, orders, or services. What can I assist you with today?'
      } else {
        response = 'Thank you for your message! I understand you need assistance. Could you provide more details so I can help you better? You can also ask about products, orders, shipping, returns, or payments.'
      }
      
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: 'agent',
          name: 'Support Agent',
          message: response,
          timestamp: new Date(),
        },
      ])
      setIsTyping(false)
    }, 1500)
  }

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!inputMessage.trim()) return

    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      name: 'You',
      message: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage('')
    simulateAgentResponse(inputMessage)
  }

  const handleQuickReply = (reply) => {
    const quickMessage = {
      id: messages.length + 1,
      sender: 'user',
      name: 'You',
      message: reply,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, quickMessage])
    simulateAgentResponse(reply)
  }

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex h-[600px] w-[calc(100%-2rem)] max-w-md flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl sm:bottom-4 sm:right-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-accent/10 to-accent/5 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
            <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-primary">Live Chat Support</h3>
            <p className="text-xs text-muted">We typically reply in seconds</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-full p-1 text-muted hover:bg-slate-100 transition"
          aria-label="Close chat"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} max-w-[80%]`}>
              <div
                className={`rounded-2xl px-4 py-2 ${
                  msg.sender === 'user'
                    ? 'bg-accent text-white'
                    : 'bg-slate-100 text-primary'
                }`}
              >
                <p className="text-sm">{msg.message}</p>
              </div>
              <span className="mt-1 text-xs text-muted">
                {msg.name} · {formatTime(msg.timestamp)}
              </span>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3">
            <div className="flex flex-col items-start">
              <div className="rounded-2xl bg-slate-100 px-4 py-2">
                <div className="flex gap-1">
                  <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '0ms' }}></div>
                  <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '150ms' }}></div>
                  <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      {messages.length === 1 && (
        <div className="border-t border-slate-200 bg-slate-50 p-3">
          <p className="mb-2 text-xs font-semibold text-muted">Quick replies:</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_REPLIES.map((reply) => (
              <button
                key={reply}
                onClick={() => handleQuickReply(reply)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-primary hover:bg-accent/10 hover:border-accent transition"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSendMessage} className="border-t border-slate-200 p-4">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim()}
            className="rounded-lg bg-accent px-4 py-2 text-white transition hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  )
}

