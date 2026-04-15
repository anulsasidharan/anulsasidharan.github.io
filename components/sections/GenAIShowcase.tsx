'use client'

import { useState } from 'react'

const sampleQuestions = [
  'Tell me about your GenAI experience',
  'What projects showcase your architecture skills?',
  'How do you approach RAG system design?',
  'What is your cloud infrastructure expertise?',
]

export default function GenAIShowcase() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <section id="genai-showcase" className="section-padding bg-linkedin-white">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="section-title">See My AI in Action</h2>
          <p className="section-subtitle">
            Ask about my experience, skills, or projects. This AI is powered by RAG on my portfolio data.
          </p>
        </div>

        {!isExpanded ? (
          <div className="max-w-2xl mx-auto">
            <div className="card text-center py-12">
              <div className="w-16 h-16 bg-linkedin-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-linkedin-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-linkedin-muted mb-6">
                Interactive AI assistant powered by RAG — built with LangChain and your portfolio content
              </p>
              <button
                onClick={() => setIsExpanded(true)}
                className="btn-primary"
              >
                Launch AI Chat
              </button>

              <div className="mt-8">
                <p className="text-sm text-linkedin-muted mb-3">Try asking:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {sampleQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => setIsExpanded(true)}
                      className="text-sm px-3 py-1.5 bg-linkedin-bg border border-linkedin-border rounded-full text-linkedin-muted hover:border-linkedin-primary hover:text-linkedin-primary transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="card p-0 overflow-hidden">
              <div className="bg-linkedin-bg px-6 py-4 border-b border-linkedin-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-linkedin-success rounded-full animate-pulse" />
                  <span className="font-medium text-linkedin-text">AI Chat Active</span>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-linkedin-muted hover:text-linkedin-text transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <iframe
                src="https://anulsasidharan-career-digital-twin.hf.space"
                className="w-full h-[500px] border-0"
                title="AI Chat - Ask about my experience"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
