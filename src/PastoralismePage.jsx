
import { Link } from 'react-router-dom'
import './pastoralisme.css'

const activites = [
  {
    title: 'Élevage bovin',
    description:
      'Développement et valorisation des activités d’élevage de bovins.',
    image:
      'https://images.unsplash.com/photo-1559538541-a43a2123da4b?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Aviculture',
    description:
      'Élevage de volailles et développement des productions avicoles.',
    image:
      'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Élevage porcin',
    description:
      'Valorisation des activités d’élevage de porcs et de production animale.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/8/82/Pig_farming_in_Cameroon_01.jpg',
  },
  {
    title: 'Pastoralisme',
    description:
      'Accompagnement et valorisation des activités pastorales.',
    image:
      'https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=1000&q=85',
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
