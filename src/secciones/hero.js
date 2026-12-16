
import heroImagen from '../assets/hero/hero.webp'

export const hero = () => {
  return `

    <section
      class="hero"
      id="inicio"
      style="background-image: url('${heroImagen}')"
    >

      <div class="hero__contenido">

        <h1>
          Cada proyecto comienza 
          con una buena ubicación.
        </h1>

        <div class="hero__linea"></div>

        <p class="hero__descripcion">
          Te ayudamos a encontrar y evaluar terrenos 
          y propiedades para establecer, invertir o 
          desarrollar tu próximo proyecto.
        </p>

        <a
          class="hero__cta"
          href="#contacto"
        >
          Cuéntanos sobre tu proyecto
          <span aria-hidden="true">↗</span>
        </a>

      </div>

    </section>

  `
}
