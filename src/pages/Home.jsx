import logo from "../assets/img/logo.png";

export default function Home() {
  return (
    <section 
      className="py-5" 
      style={{
        background: "linear-gradient(135deg, #e3f2fd, #ffffff)"
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Columna izquierda: Logo + título + descripción */}
          <div className="col-lg-6 mb-4">
            <div className="text-center text-lg-start">
              <img 
                src={logo} 
                alt="Logo RukaAprende" 
                className="img-fluid mb-4"
                style={{ maxWidth: "180px" }}
              />

              <h2 className="fw-bold mb-3">Bienvenido a RukaAprende</h2>

              <p className="text-muted fs-5">
                Plataforma educativa inclusiva diseñada para apoyar a niños y niñas con 
                dificultades de aprendizaje, entregando recursos visuales, interactivos y 
                adaptados para facilitar la comprensión.
              </p>

              <p className="text-muted">
                Este proyecto busca fomentar la motivación, el acceso a material pedagógico 
                accesible y la autonomía de los estudiantes y sus familias.
              </p>
            </div>
          </div>

          {/* Columna derecha: Login */}
          <div className="col-lg-5 offset-lg-1">
            <div className="card shadow-lg p-4 border-0 rounded-4">
              <h4 className="text-center mb-4 fw-semibold">Acceso Usuario</h4>

              <form>
                <div className="mb-3">
                  <label className="form-label fw-medium">Correo electrónico</label>
                  <input 
                    type="email" 
                    className="form-control rounded-3" 
                    placeholder="ejemplo@correo.com" 
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-medium">Contraseña</label>
                  <input 
                    type="password" 
                    className="form-control rounded-3" 
                    placeholder="********" 
                  />
                </div>

                <button 
                  type="button" 
                  className="btn btn-primary w-100 rounded-3"
                >
                  Ingresar
                </button>

                <p 
                  className="text-center mt-3 text-muted"
                  style={{ fontSize: "0.85rem" }}
                >
                  * Login demostrativo para el prototipo *
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
