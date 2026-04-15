import data from '@/lib/data'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-linkedin-white">
      <div className="section-container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">
          Career progression building enterprise data and AI platforms
        </p>

        <div className="max-w-3xl">
          {data.experience.map((job, index) => (
            <div
              key={index}
              className={`timeline-item ${index === data.experience.length - 1 ? 'pb-0' : ''}`}
            >
              <div className="timeline-dot" />
              <div className="ml-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-lg font-semibold text-linkedin-text">
                    {job.title}
                  </h3>
                  <span className="text-sm text-linkedin-muted">{job.period}</span>
                </div>
                <p className="text-linkedin-primary font-medium mb-3">{job.company}</p>
                <ul className="space-y-2">
                  {job.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-linkedin-muted">
                      <svg className="w-5 h-5 text-linkedin-success flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
