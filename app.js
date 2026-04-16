const app = document.getElementById("app");

const paginas = {
  inicio: `
    <div class="text-center fade">
      <h1>Bienvenido a Puerta Segura 🚗</h1>
      <p>Sistema de control vehicular inteligente.</p>
    </div>
  `,

  conocenos: `
    <div class="fade">
      <h2>Conócenos</h2>
      <p>Solución tecnológica para mejorar la seguridad vehicular.</p>
    </div>
  `,

  servicios: `
    <div class="fade">
      <h2>¿Qué hacemos?</h2>
      <ul class="list-group">
        <li class="list-group-item">Registro de vehículos</li>
        <li class="list-group-item">Códigos QR</li>
        <li class="list-group-item">Control de accesos</li>
      </ul>
    </div>
  `,

  equipo: `
    <div class="fade">
      <h2>Quiénes somos</h2>
      <p>Estudiantes desarrollando soluciones reales.</p>
    </div>
  `,

  contacto: `
    <div class="fade">
      <h2>Contacto</h2>
      <input class="form-control mt-2" placeholder="Nombre">
      <input class="form-control mt-2" placeholder="Correo">
      <textarea class="form-control mt-2" placeholder="Mensaje"></textarea>
      <button class="btn btn-success mt-2">Enviar</button>
    </div>
  `
};

function cargar(seccion) {
  app.innerHTML = paginas[seccion];
}

// EVENTOS (SIN RECARGA)
document.querySelectorAll("[data-seccion]").forEach(btn => {
  btn.addEventListener("click", function() {
    const seccion = this.dataset.seccion;
    cargar(seccion);
  });
});

// INICIO
cargar("inicio");