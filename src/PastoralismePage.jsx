
import { Link } from 'react-router-dom'
import agroLogo from './assets/agro-service-logo-transparent.webp'
import './commerce.css'

const activites = [
  {
    title: 'Commerce général',
    description:
      'Développement des activités commerciales et échanges de produits divers.',
    image: '/images/image-45c9bd68a321.webp',
  },
  {
    title: 'Approvisionnement',
    description:
      'Fourniture et approvisionnement en produits et marchandises.',
    image: '/images/image-49acb1066061.webp',
  },
  {
    title: 'Distribution',
    description:
      'Organisation de la distribution et de la commercialisation des produits.',
    image: '/images/image-652340e54507.webp',
  },
  {
    title: 'Prestations de services',
    description:
      'Accompagnement et réalisation de diverses prestations destinées aux particuliers et aux entreprises.',
    image: '/images/image-fd3fa63ef7f1.webp',
  },
]

export default function CommercePage() {
  return (
    <main className="agro-commerce">

      <header className="commerce-header">
        <Link to="/" className="commerce-brand">
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="commerce-logo"
          />
        </Link>

        <Link to="/#services" className="commerce-nav">
          Nos services ↗
        </Link>
      </header>

      <section className="commerce-hero">
        <div className="commerce-hero-content">
          <p>AGRO-SERVICE SARL · SERVICES & COMMERCE</p>

          <h1>
            Échanger.
            <br />
            Entreprendre.
            <br />
            <span>Développer.</span>
          </h1>

          <p className="commerce-subtitle">
            Des échanges au service des opportunités.
          </p>

          <Link to="/#contact" className="commerce-hero-button">
            Découvrir nos activités ↓
          </Link>
        </div>
      </section>

      <section className="commerce-activities">
        <div className="commerce-intro">
          <p>NOS DOMAINES D’ACTIVITÉ</p>

          <h2>
            Des services
            <br />
            <em>au cœur des échanges.</em>
          </h2>

          <span>
            Découvrez nos activités commerciales et nos différentes
            prestations de services.
          </span>
        </div>

        <div className="commerce-grid">
          {activites.map((activite, index) => (
            <article className="commerce-card" key={activite.title}>
              <img
                loading="lazy"
                decoding="async"
                src={activite.image}
                alt={activite.title}
              />

              <div className="commerce-card-content">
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

      <section className="commerce-banner">
        <div>
          <p>AGRO-SERVICE SARL · CAMEROUN</p>

          <h2>
            Créons ensemble de nouvelles opportunités commerciales.
          </h2>
        </div>

        <Link to="/#contact">
          Nous contacter ↗
        </Link>
      </section>

      <footer className="commerce-footer">
        <Link to="/" className="commerce-footer-brand">
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="commerce-footer-logo"
          />
        </Link>

        <span>Agriculture · Élevage · Commerce</span>

        <Link to="/#services">← Retour aux services</Link>
      </footer>

    </main>
  )
}
