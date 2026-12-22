import "./App.css";

export default function App() {
  return (
    <div className="layout">
      {/* Barra de navegación institucional */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="brand">
            <img
              src={`${import.meta.env.BASE_URL}UPATECO1.png`}
              alt="Logo UPATECO"
              className="brand-logo"
            />
          </div>

          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#inicio">Inicio</a>
            <a href="#mapa">Ubicación</a>
            <a href="#contacto">Contacto</a>
            <span className="nav-badge">Programación Web II</span>
          </nav>
        </div>
      </header>

      {/* Contenido principal */}
      <main id="inicio" className="main-content">
        <section className="institutional-card">
          <div className="card-top-bar" />

          <div className="card-header">
            <span className="eyebrow">42664315 - Coronel Valentina </span>
            <h1>Sede San Ramón de la Nueva Orán</h1>
            <p className="subtitle">
              Universidad Provincial de Administración, Tecnología y Oficios (UPATECO) · Salta, Argentina
            </p>
          </div>

          {/* Mapa embebido centrado */}
          <div id="mapa" className="map-wrapper">
            <iframe
              title="Mapa de UPATECO Sede Orán"
              src="https://maps.google.com/maps?q=UPATECO%20San%20Ramon%20de%20la%20Nueva%20Oran%20Salta&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Tarjetas informativas */}
          <div id="contacto" className="info-grid">
            <div className="info-box">
              <h3>📍 Dirección</h3>
              <p>San Ramón de la Nueva Orán, Salta, Argentina</p>
            </div>

            <div className="info-box">
              <h3>🕒 Horarios</h3>
              <p>Lunes a Viernes de 08:00 a 21:00 hs.</p>
            </div>

            <div className="info-box">
              <h3>✉️ Contacto</h3>
              <p>consultas@upateco.edu.ar · +54 3875-569961</p>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="footer">
        <p>
          Universidad Provincial de Administración, Tecnología y Oficios (UPATECO) · Laboratorio de Certificación · Programación Web II · 2026
        </p>
      </footer>
    </div>
  );
}