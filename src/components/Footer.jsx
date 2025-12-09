export default function Footer() {
  return (
    <footer 
      className="mt-5 py-4 text-white"
      style={{ background: "#1a237e" }} /* Azul profundo profesional */
    >
      <div className="container">
        <div className="row">

          {/* Información del Proyecto */}
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">RukaAprende</h5>
            <p className="small">
              Plataforma digital inclusiva diseñada para apoyar el aprendizaje de niños y niñas 
              con dificultades educativas, ofreciendo recursos adaptados y accesibles para familias 
              y docentes.
            </p>
          </div>

          {/* Enlaces útiles */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Enlaces</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none small">Inicio</a></li>
              <li><a href="/features" className="text-white text-decoration-none small">Recursos</a></li>
              <li><a href="/about" className="text-white text-decoration-none small">Sobre el Proyecto</a></li>
              <li><a href="/contact" className="text-white text-decoration-none small">Contacto</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Legal</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none small">Términos y Condiciones</a></li>
              <li><a href="#" className="text-white text-decoration-none small">Política de Privacidad</a></li>
              <li><a href="#" className="text-white text-decoration-none small">Uso Responsable</a></li>
            </ul>

            {/* Redes Sociales */}
            <div className="mt-3">
              <h6 className="fw-bold">Síguenos</h6>
              <div className="d-flex gap-3 mt-1">
                <a href="#" className="text-white"><i className="bi bi-facebook fs-4"></i></a>
                <a href="#" className="text-white"><i className="bi bi-instagram fs-4"></i></a>
                <a href="#" className="text-white"><i className="bi bi-twitter fs-4"></i></a>
              </div>
            </div>
          </div>

        </div>

        {/* Línea inferior */}
        <div className="text-center mt-4 small opacity-75">
          © {new Date().getFullYear()} RukaAprende — Proyecto educativo demostrativo.
        </div>
      </div>
    </footer>
  );
}
