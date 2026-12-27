
import { Link } from 'react-router-dom'
import agroLogo from './assets/agro-service-logo-transparent.webp'
import './gestion.css'

const activites = [
  {
    title: 'Gestion des exploitations',
    description:
      'Organisation et gestion des activités agricoles et rurales.',
    image: '/images/image-d5926c6f6aac.webp',
  },
  {
    title: 'Aménagement des terres',
    description:
      'Valorisation des espaces agricoles et préparation des terrains.',
    image: '/images/image-3b26e5fe6938.webp',
  },
  {
    title: 'Matériel & équipements',
    description:
      'Utilisation et organisation des équipements nécessaires aux exploitations.',
    image: '/images/image-9ca0c16c63fd.webp',
  },
  {
    title: 'Suivi des productions',
    description:
      'Suivi des cultures et valorisation des activités de production.',
    image: '/images/image-1b157eaf643a.webp',
  },
]

export default function GestionPage() {
  return (
    <main className="agro-gestion">

      <header className="gestion-header">
        <Link to="/" className="gestion-brand">
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="gestion-logo"
          />
        </Link>

        <Link to="/#services" className="gestion-nav">
          Nos services ↗
        </Link>
      </header>

      <section className="gestion-hero">
        <div className="gestion-hero-content">
          <p>AGRO-SERVICE SARL · GESTION & EXPLOITATION</p>

          <h1>
            Organiser.
            <br />
            Exploiter.
            <br />
            <span>Développer.</span>
          </h1>

          <p className="gestion-subtitle">
            Une gestion efficace au service de la production.
          </p>

          <Link to="/#contact" className="gestion-hero-button">
            Découvrir nos activités ↓
          </Link>
        </div>
      </section>

      <section className="gestion-activities">
        <div className="gestion-intro">
          <p>NOS DOMAINES D’ACTIVITÉ</p>

          <h2>
            Optimiser les ressources.
            <br />
            <em>Valoriser les exploitations.</em>
          </h2>

          <span>
            Découvrez nos domaines d’intervention dans
            la gestion et le développement des exploitations.
          </span>
        </div>

        <div className="gestion-grid">
          {activites.map((activite, index) => (
            <article className="gestion-card" key={activite.title}>
              <img
                loading="lazy"
                decoding="async"
                src={activite.image}
                alt={activite.title}
              />

              <div className="gestion-card-content">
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

      <section className="gestion-banner">
        <div>
          <p>AGRO-SERVICE SARL · CAMEROUN</p>

          <h2>
            Donnons de la valeur à vos projets
            et à vos exploitations.
          </h2>
        </div>

        <Link to="/#contact">
          Nous contacter ↗
        </Link>
      </section>

      <footer className="gestion-footer">
        <Link to="/" className="gestion-footer-brand">
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="gestion-footer-logo"
          />
        </Link>

        <span>Agriculture · Élevage · Commerce</span>

        <Link to="/#services">← Retour aux services</Link>
      </footer>

    </main>
  )
}
