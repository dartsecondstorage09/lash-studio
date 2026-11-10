import oshi from "../assets/new_oshi.webp";
import BrowserBar from "./BrowserBar";

function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">LASH ARTIST • MESQUITE, TX</p>
          <h1>
            Your new
            <br />
            <em>signature</em>
            <br />
            look.
          </h1>
          <p>
            Thoughtfully crafted lashes that feel like you, your natural rhythm,
            and the beauty you carry every day.
          </p>
          <a className="pill" href="#services">
            explore sets <b>↓</b>
          </a>
        </div>
        <div className="hero-card">
          <BrowserBar label="MY LASH LOOKBOOK" />
          <div className="bubble one">
            gym
            <br />
            girl
            <br />
            energy
          </div>
          <div className="eye">
            <img
              className="oshi"
              src={oshi}
              alt="Oshi, a model with a soft glam lash set"
            />
          </div>
          <div className="hero-label">
            <b>beauty & barbell set</b>
            <span>lash artist</span>
          </div>
          <strong className="star">✦</strong>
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