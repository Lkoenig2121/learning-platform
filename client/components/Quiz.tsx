'use client'

import { useState } from 'react'

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
  order: number
}

interface QuizProps {
  questions: Question[]
  onComplete?: (score: number, total: number) => void
}

export default function Quiz({ questions, onComplete }: QuizProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: string]: number }>({})
  const [submitted, setSubmitted] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleSelectAnswer = (questionId: string, answerIndex: number) => {
    if (submitted) return
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const handleSubmit = () => {
    setSubmitted(true)
    setShowResults(true)
    
    let correctCount = 0
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++
      }
    })
    
    if (onComplete) {
      onComplete(correctCount, questions.length)
    }
  }

  const handleReset = () => {
    setSelectedAnswers({})
    setSubmitted(false)
    setShowResults(false)
  }

  const getScore = () => {
    let correctCount = 0
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++
      }
    })
    return { correct: correctCount, total: questions.length, percentage: Math.round((correctCount / questions.length) * 100) }
  }

  const score = showResults ? getScore() : null

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-2xl shadow-xl p-8 my-8 border-2 border-blue-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900">Knowledge Check</h3>
      </div>

      {questions.map((question, index) => {
        const isCorrect = selectedAnswers[question.id] === question.correctAnswer
        const isSelected = selectedAnswers[question.id] !== undefined
        const selectedIndex = selectedAnswers[question.id]

        return (
          <div key={question.id} className="mb-8 last:mb-0">
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-gray-100">
              <div className="flex items-start gap-3 mb-4">
                <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </span>
                <p className="text-lg font-semibold text-gray-900 flex-1">{question.question}</p>
              </div>

              <div className="space-y-3">
                {question.options.map((option, optionIndex) => {
                  const isSelectedOption = selectedIndex === optionIndex
                  const isCorrectOption = optionIndex === question.correctAnswer
                  
                  let bgColor = 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                  let textColor = 'text-gray-700'
                  
                  if (showResults) {
                    if (isCorrectOption) {
                      bgColor = 'bg-green-100 border-green-400'
                      textColor = 'text-green-800'
                    } else if (isSelectedOption && !isCorrectOption) {
                      bgColor = 'bg-red-100 border-red-400'
                      textColor = 'text-red-800'
                    }
                  } else if (isSelectedOption) {
                    bgColor = 'bg-blue-100 border-blue-400'
                    textColor = 'text-blue-800'
                  }

                  return (
                    <button
                      key={optionIndex}
                      onClick={() => handleSelectAnswer(question.id, optionIndex)}
                      disabled={submitted}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${bgColor} ${textColor} ${
                        !submitted ? 'cursor-pointer hover:shadow-md transform hover:scale-[1.02]' : 'cursor-default'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          isSelectedOption 
                            ? showResults 
                              ? isCorrectOption 
                                ? 'bg-green-500 border-green-600' 
                                : 'bg-red-500 border-red-600'
                              : 'bg-blue-500 border-blue-600'
                            : 'bg-white border-gray-300'
                        }`}>
                          {isSelectedOption && (
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className="font-medium">{option}</span>
                        {showResults && isCorrectOption && (
                          <span className="ml-auto text-green-600 font-bold">✓ Correct</span>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {showResults && question.explanation && (
                <div className={`mt-4 p-4 rounded-lg ${
                  isCorrect ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'
                }`}>
                  <p className={`text-sm font-medium ${
                    isCorrect ? 'text-green-800' : 'text-yellow-800'
                  }`}>
                    <strong>{isCorrect ? '✓ Correct! ' : 'Explanation: '}</strong>
                    {question.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        )
      })}

      {!submitted && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length < questions.length}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Submit Answers
          </button>
        </div>
      )}

      {showResults && score && (
        <div className="mt-8 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mb-4">
              <span className="text-3xl font-bold text-white">{score.percentage}%</span>
            </div>
            <h4 className="text-2xl font-bold text-gray-900 mb-2">
              {score.percentage >= 80 ? '🎉 Excellent!' : score.percentage >= 60 ? '👍 Good Job!' : '💪 Keep Learning!'}
            </h4>
            <p className="text-gray-700 mb-4">
              You got <strong>{score.correct}</strong> out of <strong>{score.total}</strong> questions correct.
            </p>
            <button
              onClick={handleReset}
              className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all border-2 border-blue-200"
            >
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

