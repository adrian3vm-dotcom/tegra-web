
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

          <svg
            class="hero__flecha"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M5 19L19 5M5 5H19V19"/>
          </svg>

        </a>

      </div>

    </section>

  `
}
