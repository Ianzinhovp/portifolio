import './About.css'
import aboutPhoto from "../assets/Ian-About.jpeg"

const About = () => {
  const interests = [
    { icon: '⚖️', title: 'Direito', desc: 'Apaixonado por Direito e Justiça' },
    { icon: '🏐', title: 'Vôlei', desc: 'Atleta competitivo' },
    { icon: '🎸', title: 'Música', desc: 'Músico por vocação' },
    { icon: '🎮', title: 'Games', desc: 'Gamer nas horas vagas' },
    { icon: '💻', title: 'Front-end', desc: 'React & JavaScript' },
    { icon: '✝️', title: 'Fé', desc: 'Cristão e com propósito' },
  ]

  return (
    <section className="about section" id="sobre">
      <div className="container">
        <div className="about-grid">

          {/* PHOTO SIDE */}
          <div className="about-visual">
            <div className="about-photo-frame">
              <img src={aboutPhoto} alt="Ian Filipe" className="about-img" />
              <div className="about-photo-placeholder">
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <p>Sua foto aqui</p>
                <span>ian-about.jpg</span>
              </div>
            </div>
            <div className="about-card-quote">
              <div className="quote-mark">"</div>
              <p>Ser justo é mais que seguir regras — é escolher o certo quando ninguém está vendo.</p>
              <span>— Ian Filipe</span>
            </div>
          </div>

          {/* TEXT SIDE */}
          <div className="about-text">
            <div className="section-label">Sobre mim</div>
            <h2 className="section-title">
              Quem é o <em>Ian</em>?
            </h2>

            <p className="about-bio">
              Tenho 17 anos e sou movido por curiosidade e propósito. Estudo para ser
              <strong> Advogado</strong>, mas minha vida vai muito além do Direito:
              sou músico, atleta de vôlei, desenvolvedor front-end e gamer.
            </p>

            <p className="about-bio">
              Acredito que <strong>tecnologia e Direito</strong> caminham juntos,
              e quero construir uma carreira onde possa usar as duas para impactar vidas.
              GitHub? <a href="https://github.com/Ianzinhovp" target="_blank" rel="noreferrer">@Ianzinhovp</a>
            </p>

            <div className="interests-grid">
              {interests.map((item, i) => (
                <div className="interest-card" key={i}>
                  <span className="interest-icon">{item.icon}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About