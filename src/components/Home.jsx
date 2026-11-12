import oshi from "../assets/new_oshi.webp";
import home from "../assets/home_image.jpg";
import BrowserBar from "./BrowserBar";

function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">LASH ARTIST • MESQUITE, TX</p>
          <h1>
            Beauty is an art.
            <br />
            <em>Confidence</em>
            <br />
            is a feeling.
          </h1>
          <p>
            Thoughtfully curated beauty services, customized to enhance what makes you uniquely you. A little beauty, discipline, and a whole lot of grace.
          </p>
          <a className="pill" href="#services">
            explore sets <b>↓</b>
          </a>
        </div>
        <div className="hero-card">
          <BrowserBar label="MY LASH LOOKBOOK" />
          <div className='eye'>
            <img
              className="oshi"
              src={home}
              alt="Oshi, a model with a soft glam lash set"
            />
          </div>
        </div>
        <div className="meta">
          SCROLL TO DISCOVER <i /> 01 / 05
        </div>
      </section>
      <div className="ticker">
        SOFT GLAM <b>✦</b> PRECISE MAPPING <b>✦</b> EASY CONFIDENCE <b>✦</b>{" "}
        SOFT GLAM
      </div>
    </>
  );
}
export default Home;