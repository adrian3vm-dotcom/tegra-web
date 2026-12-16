
export const areasTegra = () => {

  const areas = [
    {
      nombre: 'Arquitectura y Diseño',
      descripcion: `
        Exploramos las posibilidades de uso,
        distribución y aprovechamiento
        de cada terreno, considerando
        las necesidades del proyecto.
      `
    },
    {
      nombre: 'Ingeniería y Factibilidad',
      descripcion: `
        Consideramos las condiciones físicas,
        los accesos, la infraestructura
        disponible y los requerimientos
        técnicos preliminares de cada ubicación.
      `
    },
    {
      nombre: 'Costos y Presupuestos',
      descripcion: `
        Incorporamos criterios de costo
        para comprender cómo las condiciones
        de un terreno pueden influir
        en la inversión del proyecto.
      `
    },
    {
      nombre: 'Gestión y Coordinación',
      descripcion: `
        Podemos coordinar la revisión
        de aspectos normativos, permisos
        y procesos relacionados con
        la adquisición o desarrollo,
        según el alcance contratado.
      `
    }
  ]

  return `

    <section
      class="areas-tegra"
      id="areas"
    >

      <div class="areas-tegra__contenedor">

        <div class="areas-tegra__encabezado">

          <h2>
            Respaldo técnico
            <br>
            desde la primera decisión.
          </h2>

          <p>
            Integramos análisis inmobiliario
            con capacidades técnicas de Grupo Valey
            para evaluar las necesidades de
            cada proyecto desde sus primeras etapas.
          </p>

        </div>

        <div class="areas-tegra__lista">

          ${areas.map(area => `

            <details
              class="areas-tegra__item"
              name="especialidad"
            >

              <summary class="areas-tegra__pregunta">

                <span class="areas-tegra__nombre">
                  ${area.nombre}
                </span>

                <span
                  class="areas-tegra__simbolo"
                  aria-hidden="true"
                ></span>

              </summary>

              <div class="areas-tegra__respuesta">

                <p>
                  ${area.descripcion}
                </p>

              </div>

            </details>

          `).join('')}

        </div>

      </div>

    </section>

  `
}
