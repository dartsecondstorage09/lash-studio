import aboutMe from "../assets/about_me.jpg";
import { bookingUrl } from "../constants/site";

function About() {
  return (
    <section className="about" id="about">
      <span className="label">( ABOUT THE STUDIO )</span>
      <div>
        <p>More than a lash appointment —</p>
        <h2>
          a little <em>ritual</em> for feeling like yourself, only brighter.
        </h2>
        <div className="about-card">
          <div className="about-photo">
            <img src={aboutMe} alt="Cristina Lopez, lash artist" />
          </div>
          <div className="notes">
            <p className="eyebrow">HELLO, BEAUTIFUL</p>
            <p>
              I’m Cristina Lopez, founder of Beauty and BarBells. Every set
              begins with a conversation, an eye-shape assessment, and a custom
              map made only for you.
            </p>
            <a href={bookingUrl} target="_blank" rel="noreferrer">
              book with me ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;