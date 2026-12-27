
import PastoralismePage from './PastoralismePage'
import CommercePage from './CommercePage'
import GestionPage from './GestionPage'
import { Link, useParams } from 'react-router-dom'
import agroLogo from './assets/agro-service-logo-transparent.webp'
import './App.css'
import './agriculture.css'

const services = [
  {
    id: 1,
    title: 'Agriculture',
    description: 'Découvrez nos domaines de production agricole.',
  },
  {
    id: 2,
    title: 'Élevage & Pastoralisme',
    description: 'Développement des activités pastorales.',
  },
  {
    id: 3,
    title: 'Gestion & Exploitation',
    description: 'Gestion et valorisation des exploitations.',
  },
  {
    id: 4,
    title: 'Services & Commerce',
    description: 'Prestations de services et commerce général.',
  },
]

const cultures = [
  {
    name: 'Maïs',
    image: '/images/image-3b26e5fe6938.webp',
  },
  {
    name: 'Pomme de terre',
    image: '/images/image-639e38ed82b7.webp',
  },
  {
    name: 'Cacao',
    image: '/images/image-a6939c8c1ca2.webp',
  },
  {
    name: 'Plantain',
    image: '/images/image-727765d398ea.webp',
  },
  {
    name: 'Palmier à huile',
    image: '/images/image-dd1f45d4391f.webp',
  },
  {
    name: 'Cultures maraîchères',
    image: '/images/image-a87dab8d269d.webp',
  },
]

function AgriculturePage() {
  return (
    <main className="agro-agriculture">
      <header className="agro-agri-header">
        <Link to="/" className="agro-agri-brand">
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="agro-agri-logo"
          />
        </Link>

        <Link to="/#services" className="agro-agri-nav">
          Nos services ↗
        </Link>
      </header>

      <section className="agro-agri-hero">
        <div className="agro-agri-hero-content">
          <p className="agro-agri-eyebrow">
            AGRO-SERVICE SARL · PRODUCTION AGRICOLE
          </p>

          <h1>
            Cultiver.
            <br />
            Développer.
            <br />
            <span>Valoriser.</span>
          </h1>

          <p className="agro-agri-hero-subtitle">
            La terre au cœur des opportunités.
          </p>
        </div>
      </section>

      <section className="agro-agri-gallery">
        <div className="agro-agri-intro">
          <p className="agro-agri-eyebrow">
            NOS DOMAINES AGRICOLES
          </p>

          <h2>
            La richesse
            <br />
            <em>de nos cultures.</em>
          </h2>

          <p className="agro-agri-description">
            Découvrez différentes cultures
            <br />
            et productions agricoles.
          </p>

          <span className="agro-agri-gold-line"></span>
        </div>

        <div className="agro-agri-grid">
          {cultures.map((culture, index) => (
            <article className="agro-agri-card" key={culture.name}>
              <img
                loading="lazy"
                decoding="async"
                src={culture.image}
                alt={`${culture.name} dans une exploitation agricole`}
                onError={(event) => {
                  event.currentTarget.src =
                    '/images/image-d5926c6f6aac.webp'
                }}
              />

              <div className="agro-agri-card-label">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{culture.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="agro-agri-banner">
        <div>
          <p>AGRO-SERVICE SARL · CAMEROUN</p>
          <h2>
            Construisons ensemble vos projets agricoles.
          </h2>
        </div>

        <Link to="/#contact" className="agro-agri-button">
          Nous contacter ↗
        </Link>
      </section>

      <footer className="agro-agri-footer">
        <Link to="/" className="agro-agri-footer-brand">
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="agro-agri-footer-logo"
          />
        </Link>

        <span>Agriculture · Pastoralisme · Commerce</span>

        <Link to="/">↑ Retour à l’accueil</Link>
      </footer>
    </main>
  )
}

function OtherServicePage({ service }) {
  return (
    <main className="service-detail-page">
      <section className="service-detail-hero">
        <p>AGRO-SERVICE SARL · NOS SERVICES</p>
        <h1>{service.title}</h1>
        <p>{service.description}</p>

        <Link to="/#services">
          ← Retour aux services
        </Link>
      </section>
    </main>
  )
}

export default function ServicePage() {
  const { id } = useParams()

  const service = services.find(
    (item) => item.id === Number(id)
  )

  if (!service) {
    return (
      <main>
        <h1>Service introuvable</h1>
        <Link to="/">Retour à l’accueil</Link>
      </main>
    )
  }

  if (Number(id) === 1) return <AgriculturePage />
  if (Number(id) === 2) return <PastoralismePage />
  if (Number(id) === 3) return <GestionPage />
  if (Number(id) === 4) return <CommercePage />

  return <OtherServicePage service={service} />
}
