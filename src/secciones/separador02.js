
export const separador02 = () => {

  const especialidades = [
    {
      nombre: 'Comercial y Retail',
      descripcion: `
        Identificamos y evaluamos ubicaciones
        para cadenas comerciales, franquicias,
        restaurantes y empresas de servicios
        que buscan establecerse o expandirse.
      `
    },
    {
      nombre: 'Industrial y Logística',
      descripcion: `
        Analizamos alternativas de ubicación
        para instalaciones industriales,
        almacenes y centros de distribución,
        considerando conectividad,
        infraestructura y operación.
      `
    },
    {
      nombre: 'Desarrollo e Inversión',
      descripcion: `
        Evaluamos terrenos y oportunidades
        inmobiliarias para identificar
        su vocación, restricciones y
        potencial de aprovechamiento.
      `
    },
    {
      nombre: 'Selección Residencial',
      descripcion: `
        Acompañamos la búsqueda y evaluación
        de terrenos para construir una vivienda,
        considerando ubicación, dimensiones,
        presupuesto y características del proyecto.
      `
    }
  ]

  return `

    <section
      class="separador02"
      id="como-podemos-ayudarte"
    >

      <div class="separador02__contenedor">

        <div class="separador02__encabezado">

          <h2>
            Nuestras especialidades.
          </h2>

          <p>
            Cada proyecto tiene necesidades distintas.
            Identificamos y evaluamos ubicaciones
            de acuerdo con su uso, características
            y objetivos de desarrollo.
          </p>

        </div>

        <!-- COMPUTADORA -->

        <div class="separador02__grid">

          ${especialidades.map(item => `

            <div class="separador02__item">

              <h3>
                ${item.nombre}
              </h3>

              <p>
                ${item.descripcion}
              </p>

              <a
                class="separador02__enlace"
                href="#contacto"
              >
                Hablemos de tu proyecto
                <span aria-hidden="true">↗</span>
              </a>

            </div>

          `).join('')}

        </div>

        <!-- CELULAR -->

        <div class="separador02__acordeon">

          ${especialidades.map(item => `

            <details class="separador02__detalle">

              <summary class="separador02__pregunta">

                ${item.nombre}

                <span
                  class="separador02__simbolo"
                  aria-hidden="true"
                ></span>

              </summary>

              <div class="separador02__respuesta">

                <p>
                  ${item.descripcion}
                </p>

                <a
                  class="separador02__enlace"
                  href="#contacto"
                >
                  Hablemos de tu proyecto
                  <span aria-hidden="true">↗</span>
                </a>

              </div>

            </details>

          `).join('')}

        </div>

      </div>

    </section>

  `
}
