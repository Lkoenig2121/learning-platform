'use client'

import { useState } from 'react'

interface CodingProblemProps {
  title: string
  description: string
  starterCode: string
  solution?: string
  language?: string
  hints?: string[]
}

export default function CodingProblem({
  title,
  description,
  starterCode,
  solution,
  language = 'javascript',
  hints = []
}: CodingProblemProps) {
  const [code, setCode] = useState(starterCode)
  const [showSolution, setShowSolution] = useState(false)
  const [showHints, setShowHints] = useState(false)
  const [currentHint, setCurrentHint] = useState(0)

  const handleReset = () => {
    setCode(starterCode)
    setShowSolution(false)
    setShowHints(false)
    setCurrentHint(0)
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-xl border-2 border-blue-200 p-6 my-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      </div>

      <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{description}</p>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-gray-700">Your Code:</label>
          <div className="flex gap-2">
            {hints.length > 0 && (
              <button
                onClick={() => {
                  setShowHints(!showHints)
                  if (!showHints && currentHint < hints.length) {
                    setCurrentHint(0)
                  }
                }}
                className="px-3 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200 transition-colors font-medium"
              >
                {showHints ? 'Hide Hints' : `💡 Show Hints (${hints.length})`}
              </button>
            )}
            {solution && (
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="px-3 py-1 text-xs bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors font-medium"
              >
                {showSolution ? 'Hide Solution' : '✓ Show Solution'}
              </button>
            )}
            <button
              onClick={handleReset}
              className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              🔄 Reset
            </button>
          </div>
        </div>

        {showHints && hints.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4 rounded-r-lg">
            <div className="flex items-start gap-3">
              <span className="text-2xl">💡</span>
              <div className="flex-1">
                <p className="font-semibold text-yellow-900 mb-1">Hint {currentHint + 1} of {hints.length}:</p>
                <p className="text-yellow-800 text-sm leading-relaxed">{hints[currentHint]}</p>
                {hints.length > 1 && (
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => setCurrentHint(Math.max(0, currentHint - 1))}
                      disabled={currentHint === 0}
                      className="px-3 py-1 text-xs bg-yellow-200 text-yellow-900 rounded hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ← Previous
                    </button>
                    <button
                      onClick={() => setCurrentHint(Math.min(hints.length - 1, currentHint + 1))}
                      disabled={currentHint === hints.length - 1}
                      className="px-3 py-1 text-xs bg-yellow-200 text-yellow-900 rounded hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-64 font-mono text-sm p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-gray-50 text-gray-800 resize-none"
          placeholder="Write your code here..."
          spellCheck={false}
        />

        {showSolution && solution && (
          <div className="mt-4 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
            <p className="font-semibold text-green-900 mb-2">✓ Solution:</p>
            <pre className="bg-white p-4 rounded border border-green-200 overflow-x-auto">
              <code className="text-sm text-gray-800">{solution}</code>
            </pre>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-600">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Try solving this problem based on what you learned in this lesson!</span>
      </div>
    </div>
  )
}

