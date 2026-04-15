import data from '@/lib/data'

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-linkedin-bg">
      <div className="section-container">
        <h2 className="section-title">Certifications</h2>
        <p className="section-subtitle">
          Professional credentials in cloud and AI platforms
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.certifications.map((cert, index) => (
            <div key={index} className="card card-hover flex items-center gap-4">
              <div className="w-12 h-12 bg-linkedin-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-linkedin-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-linkedin-text">{cert.name}</p>
                <p className="text-sm text-linkedin-muted">{cert.provider}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
