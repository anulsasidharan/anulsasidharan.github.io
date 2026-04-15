import data from '@/lib/data'

export default function About() {
  return (
    <section id="about" className="section-padding bg-linkedin-bg">
      <div className="section-container">
        <div className="card max-w-4xl">
          <h2 className="section-title text-linkedin-primary mb-6">About Me</h2>
          <div className="prose prose-linkedin">
            {data.about.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-linkedin-muted leading-relaxed mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
