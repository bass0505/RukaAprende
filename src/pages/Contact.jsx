export default function Contact() {
  return (
    <section>
      <div className="container" style={{ maxWidth: "600px" }}>
        <h2 className="mb-3">Contacto</h2>

        <p className="text-muted">
          Si deseas más información o tienes sugerencias, completa este formulario:
        </p>

        <form className="mt-3">
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input type="text" className="form-control" placeholder="Tu nombre" />
          </div>

          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input type="email" className="form-control" placeholder="correo@example.com" />
          </div>

          <div className="mb-3">
            <label className="form-label">Mensaje</label>
            <textarea className="form-control" rows="3"></textarea>
          </div>

          <button className="btn btn-primary w-100">Enviar</button>
        </form>
      </div>
    </section>
  );
}
