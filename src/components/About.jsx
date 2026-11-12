import aboutMe from "../assets/about_me.jpg";
import { bookingUrl } from "../constants/site";

function About() {
  return (
    <section className="about" id="about">
      <span className="label">( ABOUT THE STUDIO )</span>
      <div>
        <p>More than a lash appointment —</p>
        <h2>
          the heart behind <em>Beauty & Barbells</em>.
        </h2>
        <div className="about-card">
          <div className="about-photo">
            <img src={aboutMe} alt="Cristina Lopez, lash artist" />
          </div>
          <div className="notes">
            <p className="eyebrow">Hi, beautiful.</p>
            <p>
              I'm Cristina. I'm the founder and artist behind Beauty & Barbells. A brand built on the belief that beauty, confidence, and discipline can coexist.
              My love for beauty goes beyond the finished look. I love the little details, the artistry, the connections, and creating an experience where women can feel comfortable, cared for, and confident.
              My faith keeps me grounded, fitness keeps me disciplined, and my passions for beauty allows me to pour into other women. Whether you're here for your lashes, brows, or a little self-care, I'm so happy you're here.
              <em> Beauty starts within. Always.</em>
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