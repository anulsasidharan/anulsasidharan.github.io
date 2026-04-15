'use client'

import { useState } from 'react'
import data from '@/lib/data'
import type { Project } from '@/components/sections/types'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-linkedin-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-linkedin-white border-b border-linkedin-border px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-linkedin-text">{project.title}</h2>
            <p className="text-sm text-linkedin-muted">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-linkedin-muted hover:text-linkedin-text transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-linkedin-primary uppercase tracking-wider mb-2">Problem</h3>
            <p className="text-linkedin-muted">{project.problem}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-linkedin-primary uppercase tracking-wider mb-2">Solution</h3>
            <p className="text-linkedin-muted">{project.solution}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-linkedin-primary uppercase tracking-wider mb-2">Architecture</h3>
            <pre className="bg-linkedin-bg p-4 rounded-lg text-sm text-linkedin-muted overflow-x-auto whitespace-pre-wrap font-mono">
              {project.architecture}
            </pre>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-linkedin-primary uppercase tracking-wider mb-2">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-linkedin-primary/10 text-linkedin-primary rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-linkedin-primary uppercase tracking-wider mb-2">Challenges</h3>
            <ul className="space-y-2">
              {project.challenges.map((challenge, i) => (
                <li key={i} className="flex items-start gap-2 text-linkedin-muted">
                  <svg className="w-5 h-5 text-linkedin-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-linkedin-primary uppercase tracking-wider mb-2">Business Impact</h3>
            <ul className="space-y-2">
              {project.impact.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-linkedin-muted">
                  <svg className="w-5 h-5 text-linkedin-success flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4 pt-4 border-t border-linkedin-border">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projects" className="section-padding bg-linkedin-bg">
      <div className="section-container">
        <h2 className="section-title">Featured Case Studies</h2>
        <p className="section-subtitle">
          Deep dives into enterprise AI systems I have architected
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.featuredProjects.map((project) => (
            <div
              key={project.id}
              className={`card card-hover cursor-pointer ${project.isPrimary ? 'ring-2 ring-linkedin-primary' : ''}`}
              onClick={() => setSelectedProject(project)}
            >
              {project.isPrimary && (
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 bg-linkedin-primary text-white text-xs font-semibold rounded">
                    Featured
                  </span>
                </div>
              )}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-linkedin-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-linkedin-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-linkedin-text">{project.title}</h3>
                  <p className="text-sm text-linkedin-muted">{project.category}</p>
                </div>
              </div>

              <p className="text-sm text-linkedin-muted mb-4 line-clamp-3">
                {project.problem}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-linkedin-bg text-linkedin-muted text-xs rounded"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="px-2 py-0.5 text-linkedin-muted text-xs">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-linkedin-primary text-sm font-medium">
                <span>View Case Study</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-semibold text-linkedin-text mb-6">Other Projects</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.otherProjects.map((project, index) => (
              <div key={index} className="card card-hover">
                <h4 className="font-semibold text-linkedin-text mb-2">{project.title}</h4>
                <p className="text-sm text-linkedin-muted mb-3 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-linkedin-bg text-linkedin-muted text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-linkedin-primary hover:underline"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View
                </a>
              </div>
            ))}
          </div>
        </div>

        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </div>
    </section>
  )
}
