
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/dm-sans/700.css'

import '@fontsource/playfair-display/500.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/500-italic.css'
import '@fontsource/playfair-display/600-italic.css'

import { Link, Routes, Route } from 'react-router-dom'
import './App.css'
import ServicePage from './ServicePage.jsx'
import agroLogo from './assets/agro-service-logo-transparent.webp'

const services = [
  {
    title: 'Agriculture',
    description:
      'Création et développement de projets agricoles, valorisation des terres et accompagnement des initiatives de production.',
  },
  {
    title: 'Élevage & Pastoralisme',
    description:
      'Développement et gestion d’activités pastorales, valorisation des exploitations et accompagnement des projets d’élevage.',
  },
  {
    title: 'Gestion & Exploitation',
    description:
      'Organisation, gestion et commercialisation des exploitations agricoles et pastorales.',
  },
  {
    title: 'Services & Commerce',
    description:
      'Prestations de services et activités de commerce général au service des opportunités économiques.',
  },
]

function HomePage() {
  return (
    <>
      {/* NAVIGATION */}
      <header className="header">
        <a href="#accueil" className="brand">
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="brand-logo"
          />
        </a>

        <nav className="navbar">
          <a href="#accueil">Accueil</a>
          <a href="#entreprise">Notre entreprise</a>
          <a href="#services">Nos services</a>
          <a href="#activites">Nos activités</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero-section" id="accueil">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-label">
            AGRICULTURE · PASTORALISME · COMMERCE
          </span>

          <h1>
            L’agriculture d’aujourd’hui.
            <br />
            Les opportunités
            <br />
            de demain.
          </h1>

          <p>
            AGRO-SERVICE SARL accompagne le développement des activités
            agricoles, pastorales et commerciales à travers la création,
            la gestion et la valorisation des exploitations.
          </p>

          <div className="hero-buttons">
            <a href="#entreprise">Découvrir notre entreprise</a>
            <a href="#contact">Nous contacter ↗</a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>2020</strong>
              <span>Année d'immatriculation</span>
            </div>

            <div>
              <strong>3</strong>
              <span>Domaines d'intervention</span>
            </div>

            <div>
              <strong>Yaoundé</strong>
              <span>Notre siège social</span>
            </div>
          </div>
        </div>
      </section>

      {/* NOTRE ENTREPRISE */}
      <section className="about-section" id="entreprise">
        <div className="intro-left">
          <div className="section-heading">
            <span>01 — QUI SOMMES-NOUS ?</span>

            <h2>
              Faire grandir
              <br />
              <em>les ambitions.</em>
            </h2>
          </div>

          <p>
            AGRO-SERVICE SARL est une entreprise tournée vers le développement
            agricole, pastoral et commercial. Nous intervenons dans la création,
            la gestion et la commercialisation des exploitations, ainsi que dans
            diverses prestations de services et activités de commerce général.
          </p>

          <a href="#contact" className="about-link">
            Échangeons sur vos projets ↗
          </a>
        </div>

        <div className="about-card">
          <div className="about-block">
            <span>NOTRE PHILOSOPHIE</span>

            <h3>Entreprendre aujourd'hui, bâtir demain.</h3>

            <div className="legal-list">
              <p>
                <strong>NOTRE VISION</strong>
                <span>
                  Participer au développement durable des activités économiques
                  et à la création de nouvelles opportunités.
                </span>
              </p>

              <p>
                <strong>NOTRE MISSION</strong>
                <span>
                  Développer les activités de l'entreprise à travers une démarche
                  ambitieuse, responsable et orientée vers la création de valeur.
                </span>
              </p>

              <p>
                <strong>NOS VALEURS</strong>
                <span>
                  Engagement, esprit d'entreprise, sens des responsabilités
                  et volonté de construire des relations durables.
                </span>
              </p>
            </div>
          </div>

          <div className="about-signature">
            <p>AGRO-SERVICE SARL</p>
            <span>
              Cultiver les opportunités, construire l'avenir.
            </span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-top">
          <span>02 — NOS SERVICES</span>

          <h2>
            Des solutions pour
            <br />
            développer vos projets.
          </h2>

          <p>
            AGRO-SERVICE SARL s'inscrit dans une dynamique de développement
            et de valorisation des activités agricoles, pastorales et commerciales.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <Link
              to={`/services/${index + 1}`}
              className="service-card"
              key={index}
              style={{
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <span className="service-number">
                0{index + 1}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <span className="about-link">
                Découvrir le service ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* NOS ACTIVITÉS */}
      <section className="activities-section" id="activites">
        <div className="activities-image"></div>

        <div className="activities-content">
          <span>03 — NOS ACTIVITÉS</span>

          <h2>
            Des activités
            <br />
            au cœur du vivant.
          </h2>

          <p>
            AGRO-SERVICE SARL développe ses activités autour de secteurs
            complémentaires, allant de la production agricole et pastorale
            à la commercialisation, aux prestations de services et au
            commerce général.
          </p>

          <ul className="activities-list">
            <li>Agriculture et exploitation agricole.</li>
            <li>Pastoralisme et activités d’élevage.</li>
            <li>Commercialisation des produits agricoles et pastoraux.</li>
            <li>Prestations de services et commerce général.</li>
          </ul>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <span>04 — CONTACT</span>

        <h2>
          Parlons de
          <br />
          vos projets.
        </h2>

        <p>
          Vous souhaitez échanger avec AGRO-SERVICE SARL
          ou en savoir davantage sur notre entreprise ?
          Nous sommes à votre écoute.
        </p>

        <div className="contact-info">
          <div>
            <h3>Notre siège</h3>
            <p>Ngousso, Yaoundé, Cameroun</p>
          </div>

          <div>
            <h3>Adresse postale</h3>
            <p>BP 6412 Yaoundé</p>
          </div>

          <div>
            <h3>Responsable</h3>
            <p>Kuntz Daniel BAKANG</p>
          </div>
        </div>

        <div className="contact-contacts">
          <div className="contact-item">
            <h3>Téléphone</h3>
            <a href="tel:+237657886994">
              +237 657 886 994
            </a>
            <a href="tel:+237654925180">
              +237 654 925 180
            </a>
          </div>

          <div className="contact-item">
            <h3>E-mail</h3>
            <a href="mailto:agroservice237@gmail.com">
              agroservice237@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <img
            src={agroLogo}
            alt="AGRO-SERVICE SARL"
            className="footer-logo"
          />

          <p>Agriculture · Pastoralisme · Commerce</p>
        </div>

        <p>
          © {new Date().getFullYear()} AGRO-SERVICE SARL.
          Tous droits réservés.
        </p>

        <p>RCCM : RC/YAO/2020/B/499</p>
      </footer>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services/:id" element={<ServicePage />} />
    </Routes>
  )
}

export default App
