import './Projects.css'

const Projects = () => {
  const projects = [
    {
      num: '01',
      title: 'Portfolio Pessoal',
      desc: 'Este mesmo portfolio que você está vendo agora. Desenvolvido com React, JavaScript e CSS avançado.',
      tags: ['React', 'JavaScript', 'CSS'],
      link: 'https://github.com/Ianzinhovp',
      status: 'Live',
    },
    {
      num: '02',
      title: 'Projeto em Desenvolvimento',
      desc: 'Em breve. Novas ideias estão sendo construídas. Acompanhe no GitHub.',
      tags: ['Em breve'],
      link: 'https://github.com/Ianzinhovp',
      status: 'WIP',
    },
    {
      num: '03',
      title: 'Mais por vir...',
      desc: 'Sempre aprendendo e construindo. Novos projetos em breve.',
      tags: ['React', 'Node.js'],
      link: 'https://github.com/Ianzinhovp',
      status: 'WIP',
    },
  ]

  return (
    <section className="projects section" id="projetos">
      <div className="container">
        <div className="section-label">Projetos</div>
        <h2 className="section-title">O que eu <em>construo</em></h2>

        <div className="projects-list">
          {projects.map((p, i) => (
            <a
              key={i}
              className="project-card"
              href={p.link}
              target="_blank"
              rel="noreferrer"
            >
              <span className="proj-num">{p.num}</span>

              <div className="proj-info">
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-tags">
                  {p.tags.map((tag) => (
                    <span key={tag} className="proj-tag">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="proj-right">
                <span className={`proj-status ${p.status === 'Live' ? 'live' : 'wip'}`}>
                  <span className="status-dot" />
                  {p.status}
                </span>
                <svg className="proj-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10"/>
                </svg>
              </div>
            </a>
          ))}
        </div>

        <div className="projects-cta">
          <a href="https://github.com/Ianzinhovp" target="_blank" rel="noreferrer" className="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
            Ver todos no GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects