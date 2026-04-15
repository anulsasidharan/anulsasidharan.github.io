import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Anu L Sasidharan | GenAI Architect',
  description: 'Principal GenAI Architect with 13+ years in data engineering. Building enterprise AI systems at petabyte scale. Specializing in RAG, LLMs, and AI agent orchestration.',
  keywords: ['GenAI', 'AI Architect', 'Machine Learning', 'RAG', 'LLM', 'Data Engineering', 'Big Data', 'Hadoop', 'AWS'],
  authors: [{ name: 'Anu L Sasidharan' }],
  openGraph: {
    title: 'Anu L Sasidharan | GenAI Architect',
    description: 'Principal GenAI Architect with 13+ years in data engineering. Building enterprise AI systems at petabyte scale.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anu L Sasidharan | GenAI Architect',
    description: 'Principal GenAI Architect with 13+ years in data engineering.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
