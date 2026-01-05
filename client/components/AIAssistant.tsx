'use client'

import { useState, useRef, useEffect } from 'react'

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [showTooltip, setShowTooltip] = useState(true)
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant', content: string }>>([
    {
      role: 'assistant',
      content: "👋 Hi! I'm your AI learning assistant! Click me anytime you need help understanding concepts or have coding questions. I'm here to help you learn!"
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Hide tooltip after 8 seconds or when chat opens
  useEffect(() => {
    if (showTooltip) {
      const timer = setTimeout(() => {
        setShowTooltip(false)
      }, 8000)
      return () => clearTimeout(timer)
    }
  }, [showTooltip])

  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false)
    }
  }, [isOpen])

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

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsTyping(true)

    // Simulate AI response (in a real app, this would call an AI API)
    setTimeout(() => {
      const response = generateResponse(userMessage)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])
      setIsTyping(false)
    }, 1000)
  }

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Coding-related questions
    if (lowerMessage.includes('code') || lowerMessage.includes('syntax') || lowerMessage.includes('error')) {
      return "I'd be happy to help with your coding question! Could you provide more details about:\n\n• What programming language or framework you're working with?\n• The specific error message or issue you're encountering?\n• What you're trying to accomplish?\n\nOnce I have these details, I can provide a more targeted solution! 💻"
    }

    // React-specific
    if (lowerMessage.includes('react') || lowerMessage.includes('component') || lowerMessage.includes('props')) {
      return "Great question about React! Here are some key concepts:\n\n• **Components**: Reusable pieces of UI that return JSX\n• **Props**: Data passed from parent to child components (read-only)\n• **State**: Component-specific data that can change over time\n• **Hooks**: Functions that let you use React features in functional components\n\nWhat specific aspect of React would you like to explore further? 🚀"
    }

    // HTML/CSS questions
    if (lowerMessage.includes('html') || lowerMessage.includes('css') || lowerMessage.includes('styling')) {
      return "I can help with HTML and CSS! Here's a quick overview:\n\n• **HTML**: Provides the structure and content of your webpage\n• **CSS**: Controls the visual appearance and layout\n• **Selectors**: Target specific elements (tags, classes, IDs)\n• **Properties**: Control colors, spacing, fonts, and more\n\nWhat specific question do you have about HTML or CSS? 🎨"
    }

    // General confusion/help
    if (lowerMessage.includes('confused') || lowerMessage.includes('understand') || lowerMessage.includes('help') || lowerMessage.includes('explain')) {
      return "I'm here to help clarify things! Could you tell me:\n\n• Which lesson or concept you're working on?\n• What specific part is confusing?\n• What you've tried so far?\n\nWith this information, I can provide a clearer explanation tailored to your needs! 📚"
    }

    // Python questions
    if (lowerMessage.includes('python') || lowerMessage.includes('function') || lowerMessage.includes('loop')) {
      return "Python is a great language to learn! Here are some basics:\n\n• **Functions**: Defined with `def function_name()`\n• **Loops**: Use `for` or `while` to repeat code\n• **Variables**: No type declaration needed\n• **Indentation**: Very important for code structure\n\nWhat specific Python concept can I help you with? 🐍"
    }

    // Default response
    return "That's an interesting question! I'm here to help you learn. Could you provide a bit more context about:\n\n• What lesson or topic you're working on?\n• What specific help you need?\n• Any code or error messages you're seeing?\n\nThe more details you share, the better I can assist you! 😊"
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Floating AI Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center group hover:scale-110 ${
          isOpen ? 'rotate-180' : ''
        }`}
        aria-label="Open AI Assistant"
      >
        <svg
          className="w-8 h-8 text-white transition-transform group-hover:scale-110"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
          />
        </svg>
        {!isOpen && (
          <span className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl border-2 border-purple-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Learning Assistant</h3>
                <p className="text-xs text-white/80">Here to help you learn!</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
              aria-label="Close chat"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-white border-2 border-purple-100 text-gray-800 shadow-sm'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-purple-100 rounded-2xl px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about the lessons..."
                className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-400 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold shadow-lg"
              >
                Send
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              💡 Try asking about React, HTML, CSS, Python, or any coding concepts!
            </p>
          </div>
        </div>
      )}

      {/* Initial Tooltip (only shows when closed and for first 8 seconds) */}
      {!isOpen && showTooltip && (
        <div className="fixed bottom-28 right-6 z-40 w-72 bg-white rounded-xl shadow-xl border-2 border-purple-200 p-4 animate-fade-in">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Close tooltip"
          >
            <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🤖</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800 mb-1">Need Help?</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                Click me if you have any misunderstandings while going through the lessons! I can help with coding questions too! 💬
              </p>
            </div>
          </div>
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-r-2 border-b-2 border-purple-200 transform rotate-45" />
        </div>
      )}
    </>
  )
}

