
import { Link } from 'react-router-dom'
import './pastoralisme.css'

const activites = [
  {
    title: 'Élevage bovin',
    description:
      'Développement et valorisation des activités d’élevage de bovins.',
    image:
      '/images/image-d7a5b44a60be.webp',
  },
  {
    title: 'Aviculture',
    description:
      'Élevage de volailles et développement des productions avicoles.',
    image:
      '/images/image-67f8b951557a.webp',
  },
  {
    title: 'Élevage porcin',
    description:
      'Valorisation des activités d’élevage de porcs et de production animale.',
    image:
      '/images/image-c08a837769c5.webp',
  },
  {
    title: 'Pastoralisme',
    description:
      'Accompagnement et valorisation des activités pastorales.',
    image:
      '/images/image-85cea5b140be.webp',
  },
]

export default function PastoralismePage() {
  return (
    <main className="agro-pastoral">

      <header className="pastoral-header">
        <Link to="/" className="pastoral-brand">
          <span>🌿</span>
          <div>
            AGRO-SERVICE
            <small>SARL · CAMEROUN</small>
          </div>
        </Link>

        <Link to="/#services" className="pastoral-nav">
          Nos services ↗
        </Link>
      </header>

      <section className="pastoral-hero">
        <div className="pastoral-hero-content">
          <p>AGRO-SERVICE SARL · ÉLEVAGE & PASTORALISME</p>

          <h1>
            Élever.
            <br />
            Développer.
            <br />
            <span>Valoriser.</span>
          </h1>

          <p className="pastoral-subtitle">
            L’élevage au cœur du développement.
          </p>

          <Link to="/#contact" className="pastoral-hero-button">
            Découvrir nos activités ↓
          </Link>
        </div>
      </section>

      <section className="pastoral-activities">
        <div className="pastoral-intro">
          <p>NOS DOMAINES D’ACTIVITÉ</p>

          <h2>
            Des activités
            <br />
            <em>pour un avenir durable.</em>
          </h2>

          <span>
            Découvrez nos différents domaines d’élevage
            et de développement pastoral.
          </span>
        </div>

        <div className="pastoral-grid">
          {activites.map((activite, index) => (
            <article className="pastoral-card" key={activite.title}>
              <img
                loading="lazy"
                decoding="async"
                src={activite.image}
                alt={activite.title}
                loading="lazy"
              />

              <div className="pastoral-card-content">
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3>{activite.title}</h3>

                <p>{activite.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pastoral-banner">
        <div>
          <p>AGRO-SERVICE SARL · CAMEROUN</p>

          <h2>
            Ensemble, développons les opportunités
            de l’élevage et du pastoralisme.
          </h2>
        </div>

        <Link to="/#contact">
          Nous contacter ↗
        </Link>
      </section>

      <footer className="pastoral-footer">
        <Link to="/">🌿 AGRO-SERVICE SARL</Link>

        <span>Agriculture · Élevage · Commerce</span>

        <Link to="/#services">← Retour aux services</Link>
      </footer>

    </main>
  )
}
