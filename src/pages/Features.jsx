export default function Features() {
  return (
    <section className="py-5">
      <div className="container">

        {/* Título Principal */}
        <h2 className="text-center mb-4 fw-bold">Recursos Educativos</h2>

        {/* Tarjetas principales */}
        <div className="row g-4">

          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h5 className="card-title text-primary">📘 Material Visual</h5>
                <p className="card-text text-muted">
                  Imágenes, pictogramas y elementos gráficos que facilitan la comprensión de contenidos,
                  apoyando el aprendizaje visual.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h5 className="card-title text-primary">🧠 Ejercicios Interactivos</h5>
                <p className="card-text text-muted">
                  Actividades diseñadas para reforzar habilidades cognitivas básicas de forma guiada y accesible.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              <div className="card-body">
                <h5 className="card-title text-primary">♿ Accesibilidad</h5>
                <p className="card-text text-muted">
                  Interfaz simple, colores amigables y navegación clara según criterios de accesibilidad.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Sección del ejemplo educativo */}
        <div className="mt-5">
          <h3 className="text-center mb-4">Ejemplo de Actividad Educativa</h3>

          <div className="row justify-content-center">
            <div className="col-md-6">

              <div className="card shadow-lg border-0">
                <div className="card-body">
                  <h4 className="card-title text-primary">
                    🧩 Actividad: Asociación de Palabras
                  </h4>

                  <p className="text-muted mt-2">
                    Una actividad diseñada para reforzar vocabulario y comprensión lectora
                    mediante la asociación de conceptos relacionados.
                  </p>

                  <hr />

                  {/* ejemplo visual */}
                  <div className="d-flex justify-content-between px-3">
                    <div className="p-3 bg-light rounded shadow-sm text-center">
                      <strong>🌞 Sol</strong>
                    </div>
                    <div className="p-3 bg-light rounded shadow-sm text-center">
                      <strong>➡</strong>
                    </div>
                    <div className="p-3 bg-light rounded shadow-sm text-center">
                      <strong>Calor 🔥</strong>
                    </div>
                  </div>

                  <div className="text-center mt-3">
                    <button className="btn btn-primary btn-sm">
                      Probar Actividad
                    </button>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
