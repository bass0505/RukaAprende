import logo2 from "../assets/img/logo 2.png";   // ← con espacio
import logo3 from "../assets/img/logo3.png";
import logo4 from "../assets/img/logo4.png";
import logo5 from "../assets/img/logo5.png";
import logo6 from "../assets/img/logo6.png";

export default function AppDemo() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Título principal */}
        <h2 className="text-center mb-4 fw-bold">Vista Preliminar de la App Móvil</h2>
        <p className="text-center text-muted mb-5">
          Propuesta visual del diseño móvil de RukaAprende.  
          Una interfaz clara, accesible y pensada para apoyar diferentes necesidades educativas.
        </p>

        {/* 3 imágenes promocionales */}
        <div className="row g-4 justify-content-center">

          {/* Imagen promocional 1 */}
          <div className="col-md-4 col-sm-6">
            <div className="card shadow-sm border-0">
              <img src={logo2} className="card-img-top rounded" alt="Promocional 1" />
              <div className="card-body text-center">
                <h5 className="card-title">Presentación de la Plataforma</h5>
                <p className="card-text text-muted">
                  Imagen promocional que ilustra la propuesta educativa de RukaAprende.
                </p>
              </div>
            </div>
          </div>

          {/* Imagen promocional 2 */}
          <div className="col-md-4 col-sm-6">
            <div className="card shadow-sm border-0">
              <img src={logo3} className="card-img-top rounded" alt="Promocional 2" />
              <div className="card-body text-center">
                <h5 className="card-title">Logotipo</h5>
                <p className="card-text text-muted">
                  
                </p>
              </div>
            </div>
          </div>

          {/* Imagen promocional 3 */}
          <div className="col-md-4 col-sm-6">
            <div className="card shadow-sm border-0">
              <img src={logo4} className="card-img-top rounded" alt="Promocional 3" />
              <div className="card-body text-center">
                <h5 className="card-title">Logotipo</h5>
                <p className="card-text text-muted">
                
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Actividades educativas (tus últimas dos imágenes) */}
        <h3 className="text-center fw-bold mt-5">Ejemplos de Actividades</h3>
        <p className="text-center text-muted mb-4">
          Muestras visuales de actividades pedagógicas enfocadas en el refuerzo cognitivo y lingüístico.
        </p>

        <div className="row g-4 justify-content-center">

          {/* Actividad 1 */}
          <div className="col-md-4 col-sm-6">
            <div className="card shadow-sm border-0">
              <img src={logo5} className="card-img-top rounded" alt="Actividad 1" />
              <div className="card-body text-center">
                <h5 className="card-title">Ejercicio de dislexia</h5>
                <p className="card-text text-muted">
                 Actividad centrada en la asociación visual verbal, diseñada para fortalecer la lectura temprana, la identificación de palabras y la comprensión de conceptos en estudiantes con dislexia.
                </p>
              </div>
            </div>
          </div>

          {/* Actividad 2 */}
          <div className="col-md-4 col-sm-6">
            <div className="card shadow-sm border-0">
              <img src={logo6} className="card-img-top rounded" alt="Actividad 2" />
              <div className="card-body text-center">
                <h5 className="card-title">Ejercicio de dislexia</h5>
                <p className="card-text text-muted">
                  Actividad diseñada para mejorar la atención, categorización y organización mental.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Actividades creadas adicionales */}
        <div className="mt-5">
          <h3 className="text-center fw-bold">Actividades Adicionales</h3>
          <p className="text-center text-muted mb-4">
            Ejemplos de otras actividades pensadas para diferentes necesidades educativas.
          </p>

          <div className="row g-4">

            {/* Actividad para TDAH */}
            <div className="col-md-6">
              <div className="card p-3 shadow-sm border-0">
                <h5 className="text-primary">🟦 Actividad para TDAH — Secuencias Cortas</h5>
                <p className="text-muted">
                  Ordenar 3–4 imágenes en la secuencia correcta ayuda a trabajar atención y planificación.
                </p>
              </div>
            </div>

            {/* Actividad para Dislexia */}
            <div className="col-md-6">
              <div className="card p-3 shadow-sm border-0">
                <h5 className="text-danger">🔤 Actividad para Dislexia — Palabras Simples</h5>
                <p className="text-muted">
                  Asociar imágenes con palabras que comparten sonidos iniciales: “Sol – Sopa – Silla”.
                </p>
              </div>
            </div>

            {/* Actividad para TEL */}
            <div className="col-md-6">
              <div className="card p-3 shadow-sm border-0">
                <h5 className="text-warning">🗣 Actividad para TEL — Vocabulario Básico</h5>
                <p className="text-muted">
                  Identificar objetos cotidianos con apoyo visual para fortalecer lenguaje expresivo.
                </p>
              </div>
            </div>

            {/* Actividad para TEA */}
            <div className="col-md-6">
              <div className="card p-3 shadow-sm border-0">
                <h5 className="text-info">🧩 Actividad para TEA — Emparejar Emociones</h5>
                <p className="text-muted">
                  Relacionar caras expresando emociones con situaciones simples: alegría, enojo, sorpresa.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
