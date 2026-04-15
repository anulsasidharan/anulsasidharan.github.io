import data from '@/lib/data'

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-linkedin-text">{name}</span>
        <span className="text-sm text-linkedin-muted">{level}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: `${level}%` }} />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-linkedin-bg">
      <div className="section-container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">
          Technical competencies across the AI and data engineering stack
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.skills.map((category) => (
            <div key={category.category} className="card">
              <h3 className="text-lg font-semibold text-linkedin-text mb-6">
                {category.category}
              </h3>
              {category.items.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold text-linkedin-text mb-4">Technology Stack</h3>
          <div className="flex flex-wrap gap-2">
            {Array.from(new Set(data.featuredProjects.flatMap(p => p.techStack))).map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-linkedin-white border border-linkedin-border rounded-full text-sm text-linkedin-muted hover:border-linkedin-primary hover:text-linkedin-primary transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
