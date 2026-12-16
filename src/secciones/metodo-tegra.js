
import nombreTegra from '../assets/logos/nombretegra.png'

export const metodoTegra = () => {
  return `

    <section class="metodo-tegra" id="metodo">

      <div class="metodo-tegra__contenedor">

        <div class="metodo-tegra__izquierda">

          <h2 class="metodo-tegra__titulo">

            <span>El método</span>

            <img
              src="${nombreTegra}"
              alt="TEGRA"
              class="metodo-tegra__nombre notranslate"
              translate="no"
            >

          </h2>

          <p>
            De la búsqueda de una ubicación
            a una decisión fundamentada.
          </p>

          <div class="metodo-tegra__pasos">

            <div class="metodo-tegra__paso">

              <span class="notranslate" translate="no">T</span>

              <p>Trazamos los objetivos</p>

            </div>

            <div class="metodo-tegra__paso">

              <span class="notranslate" translate="no">E</span>

              <p>Evaluamos el mercado y el entorno</p>

            </div>

            <div class="metodo-tegra__paso">

              <span class="notranslate" translate="no">G</span>

              <p>Generamos alternativas de ubicación</p>

            </div>

            <div class="metodo-tegra__paso">

              <span class="notranslate" translate="no">R</span>

              <p>Revisamos la viabilidad del proyecto</p>

            </div>

            <div class="metodo-tegra__paso">

              <span class="notranslate" translate="no">A</span>

              <p>Acompañamos la toma de decisiones</p>

            </div>

          </div>

        </div>

        <div class="metodo-tegra__imagen"></div>

      </div>

    </section>

  `
}
