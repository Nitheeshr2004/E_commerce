import { useState } from 'react'
import LiveChat from './LiveChat'

export default function ChatButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Open chat"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 rounded-lg bg-white shadow-xl">
          <LiveChat />
          <button
            onClick={() => setIsOpen(false)}
            className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-slate-400 text-white hover:bg-slate-500 flex items-center justify-center"
          >
            ✕
          </button>
        </div>
      )}
    </>
  )
}
