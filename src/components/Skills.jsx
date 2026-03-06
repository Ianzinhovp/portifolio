import { useEffect, useRef } from 'react'
import './Skills.css'

const Skills = () => {
  const barsRef = useRef([])

  const techSkills = [
    { name: 'React', level: 70, icon: '⚛️' },
    { name: 'JavaScript', level: 68, icon: '🟨' },
    { name: 'HTML & CSS', level: 85, icon: '🎨' },
    { name: 'Git & GitHub', level: 60, icon: '🐙' },
  ]

  const softSkills = [
    { icon: '🧠', title: 'Pensamento crítico', desc: 'Analiso situações com lógica jurídica e técnica' },
    { icon: '🎯', title: 'Foco e disciplina', desc: 'Atleta e estudante simultaneamente' },
    { icon: '🤝', title: 'Comunicação', desc: 'Clareza e objetividade em qualquer contexto' },
    { icon: '🔥', title: 'Aprendizado contínuo', desc: 'Sempre evoluindo e buscando mais' },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target.querySelector('.bar-fill')
            if (bar) {
              bar.style.width = bar.dataset.width + '%'
              bar.style.transition = 'width 1.2s cubic-bezier(0.23, 1, 0.32, 1)'
            }
          }
        })
      },
      { threshold: 0.3 }
    )
    barsRef.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-label">Habilidades</div>
        <h2 className="section-title">O que eu <em>domino</em></h2>

        <div className="skills-grid">
          {/* TECH */}
          <div className="skills-block">
            <h3 className="skills-block-title">
              <span>💻</span> Tecnologia
            </h3>
            <div className="skill-bars">
              {techSkills.map((skill, i) => (
                <div
                  className="skill-bar-item"
                  key={i}
                  ref={(el) => (barsRef.current[i] = el)}
                >
                  <div className="skill-bar-header">
                    <span className="skill-name">
                      <span>{skill.icon}</span> {skill.name}
                    </span>
                    <span className="skill-pct">{skill.level}%</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: '0%' }}
                      data-width={skill.level}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SOFT */}
          <div className="skills-block">
            <h3 className="skills-block-title">
              <span>🌟</span> Soft Skills
            </h3>
            <div className="soft-grid">
              {softSkills.map((item, i) => (
                <div className="soft-card" key={i}>
                  <span className="soft-icon">{item.icon}</span>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tools */}
        <div className="tools-section">
          <p className="tools-label">Ferramentas & Tecnologias</p>
          <div className="tools-list">
            {['React', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'GitHub', 'Figma', 'VS Code', 'Node.js'].map((t) => (
              <span key={t} className="tool-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills