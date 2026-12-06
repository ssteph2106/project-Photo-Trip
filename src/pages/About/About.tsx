import '../../styles/About.css'
import authorPhoto from '../../assets/images/me.jpeg'

function About() {
  return (
    <main className="about">
      <section className="about__hero">
        <div className="about__hero-content">
          <span className="about__eyebrow">
            DESCUBRE · EXPLORA · PLANEA
          </span>

          <h1 className="about__title">
            Cada viaje comienza con una idea.
          </h1>

          <p className="about__description">
            PhotoTrip conecta tu pasión por descubrir lugares con
            la información que necesitas para planear tu próxima
            aventura fotográfica.
          </p>
        </div>
      </section>

      <section className="about__intro">
        <span className="about__eyebrow">
          NUESTRA INSPIRACIÓN
        </span>

        <h2 className="about__heading">
          El mundo está lleno de lugares por descubrir.
        </h2>

        <p className="about__text">
          Creemos que cada destino tiene algo especial que ofrecer.
          Desde paisajes naturales hasta rincones de nuevas ciudades,
          PhotoTrip nace para ayudarte a explorar el mundo y encontrar
          el momento perfecto para tu próxima aventura.
        </p>
      </section>

      <section className="about__features">
        <article className="about__feature">
          <span className="about__feature-number">01</span>
          <h3>Descubre destinos</h3>
          <p>
            Busca ciudades y encuentra nuevos lugares para agregar
            a tu lista de próximas aventuras.
          </p>
        </article>

        <article className="about__feature">
          <span className="about__feature-number">02</span>
          <h3>Consulta el clima</h3>
          <p>
            Revisa las condiciones actuales y el pronóstico de
            siete días antes de preparar tu viaje.
          </p>
        </article>

        <article className="about__feature">
          <span className="about__feature-number">03</span>
          <h3>Guarda favoritos</h3>
          <p>
            Conserva tus destinos favoritos y vuelve a consultar
            su información cuando lo necesites.
          </p>
        </article>
      </section>

      <section className="about__author">
        <div className="about__author-image-container">
          <img
            className="about__author-image"
            src={authorPhoto}
            alt="Fotografía de la autora de PhotoTrip"
          />
        </div>

        <div className="about__author-content">
          <span className="about__eyebrow">
            SOBRE LA AUTORA
          </span>

          <h2 className="about__heading">
            Stephanie Mendoza: creadora de PhotoTrip.
          </h2>

          <p className="about__text">
            Soy una apasionada de la fotografía y la naturaleza.
            Me encanta descubrir nuevos lugares y
            encontrar nuevas perspectivas para capturar el mundo.
          </p>

          <p className="about__text">
            PhotoTrip nació de la unión de esos intereses y de la idea
            de tener en un solo lugar información que ayude a planear
            cada aventura. Porque conocer el clima también puede ser
            parte de preparar una gran experiencia.
          </p>
        </div>
      </section>

      <section className="about__technology">
        <span className="about__eyebrow">
          DETRÁS DE PHOTOTRIP
        </span>

        <h2 className="about__heading">
          Tecnología para explorar mejor.
        </h2>

        <p className="about__text">
          PhotoTrip está construido con React y TypeScript.
          Para consultar información meteorológica utiliza la API de Open-Meteo.
        </p>

        <p className="about__attribution">
          Weather data by Open-Meteo.com
        </p>
      </section>
    </main>
  )
}

export default About

