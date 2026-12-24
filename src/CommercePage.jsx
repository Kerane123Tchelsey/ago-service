
import { Link } from 'react-router-dom'
import './commerce.css'

const activites = [
  {
    title: 'Commerce général',
    description:
      'Développement des activités commerciales et échanges de produits divers.',
    image:
      'https://www.cameroontradehub.cm/uploads/media/article/0001/02/thumb_1156_article_big.jpeg',
  },
  {
    title: 'Approvisionnement',
    description:
      'Fourniture et approvisionnement en produits et marchandises.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Distribution',
    description:
      'Organisation de la distribution et de la commercialisation des produits.',
    image:
      'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Prestations de services',
    description:
      'Accompagnement et réalisation de diverses prestations destinées aux particuliers et aux entreprises.',
    image:
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85',
  },
]

export default function CommercePage() {
  return (
    <main className="agro-commerce">

      <header className="commerce-header">
        <Link to="/" className="commerce-brand">
          <span>🌿</span>
          <div>
            AGRO-SERVICE
            <small>SARL · CAMEROUN</small>
          </div>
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
                src={activite.image}
                alt={activite.title}
                loading="lazy"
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
        <Link to="/">🌿 AGRO-SERVICE SARL</Link>

        <span>Agriculture · Élevage · Commerce</span>

        <Link to="/#services">← Retour aux services</Link>
      </footer>

    </main>
  )
}
