import './AboutUs.css';

/**
 * AboutUs — Quiénes somos, misión y visión.
 * Props: data (about de content.js)
 */
export default function AboutUs({ data }) {
  const { sectionTitle, sectionId, whoWeAre, mission, vision } = data;

  return (
    <section
      className="about section--alt"
      id={sectionId}
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="section__header">
          <span className="section__label" aria-hidden="true">La institución</span>
          <h2 className="section__title" id="about-title">{sectionTitle}</h2>
        </div>

        <div className="about__layout">
          {/* Quiénes somos */}
          <div className="about__who-we-are">
            <h3 className="about__who-title">{whoWeAre.heading}</h3>
            {whoWeAre.paragraphs.map((p, i) => (
              <p key={i} className="about__who-text">{p}</p>
            ))}
          </div>

          {/* Misión y visión */}
          <div className="about__cards">
            {/* Misión */}
            <div className="about__card">
              <div className="about__card-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                </svg>
                <h3 className="about__card-heading">{mission.heading}</h3>
              </div>
              <p className="about__card-text">{mission.text}</p>
            </div>

            {/* Visión */}
            <div className="about__card">
              <div className="about__card-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                </svg>
                <h3 className="about__card-heading">{vision.heading}</h3>
              </div>
              <p className="about__card-text">{vision.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
