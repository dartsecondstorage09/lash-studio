import { useEffect, useState } from "react";
import aboutMe from "./assets/about_me.jpg";
import logo from "./assets/logo.webp";
import oshi from "./assets/oshi.webp";
import { useServicesFromSheet } from "./useServicesFromSheet";
import { useInstagramPostsFromSheet } from "./useInstagramPostsFromSheet";
import "./App.css";
function InstagramEmbed({ url, caption = true }) {
  useEffect(() => {
    if (!window.instgrm) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => window.instgrm?.Embeds.process();
      document.body.appendChild(script);
    } else {
      window.instgrm.Embeds.process();
    }
  }, [url]);
  return (
    <blockquote
      className="instagram-media"
      data-instgrm-permalink={url}
      data-instgrm-captioned={caption ? "" : undefined}
      data-instgrm-version="14"
      style={{ margin: 0 }}
    />
  );
}
function BrowserBar({ label }) {
  return (
    <div className="browser-bar">
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
      <span>✦ 2026</span>
    </div>
  );
}
function App() {
  const { posts, status: instagramPostsStatus } = useInstagramPostsFromSheet(3); 
  const {services,status} = useServicesFromSheet();
  const [currentServiceIdx, setCurrentServiceIdx] = useState(0);
  const nextService = () => {
    setCurrentServiceIdx((prev) => (prev + 1) % services.length);
  };
  const prevService = () => {
    setCurrentServiceIdx((prev) => (prev - 1 + services.length) % services.length);
  };
  const currentService = services[currentServiceIdx];

  return (
    <main>
      <nav>
        <a className="brand" href="#home">
          <img src={logo} alt="Beauty & Barbells" />
        </a>
        <div className="links">
          <a href="#about">about</a>
          <a href="#services">services</a>
          <a href="#gallery">gallery</a>
        </div>
        <a className="book" href="https://book.squareup.com/appointments/3wc7azcswyfz9o/location/LJPK0ZYBFY4MA/services?buttonTextColor=000000&color=e3bc9a&locale=en&referrer=so" target="_blank" rel="noreferrer">
          book now ↗
        </a>
      </nav>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">LASH ARTIST • MESQUITE,TX</p>
          <h1>
            Your new
            <br />
            <em>signature</em>
            <br />
            look.
          </h1>
          <p>
            Thoughtfully crafted lashes that feel like you,
            your natural rhythm, and the beauty you carry every day.
          </p>
          <a className="pill" href="#services">
            explore sets <b>↓</b>
          </a>
        </div>  
        <div className="hero-card">
          <BrowserBar label="MY LASH LOOKBOOK" />
          <div className="bubble one">
            soft
            <br />
            girl
            <br />
            energy
          </div>
          <div className="bubble two">
            ✦<br />
            lash
            <br />
            artist
          </div>
          <div className="eye">
            <img className='oshi' src={oshi} alt="Oshi, a model with a soft glam lash set" />
          </div>
          <div className="hero-label">
            <b>beauty & barbell set</b>
            <span>made to linger</span>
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
                I’m Cristina Lopez, founder of Beauty and BarBells. Every set begins
                with a conversation, an eye-shape assessment, and a custom map
                made only for you.
              </p>
              <a href="https://book.squareup.com/appointments/3wc7azcswyfz9o/location/LJPK0ZYBFY4MA/services?buttonTextColor=000000&color=e3bc9a&locale=en&referrer=so" target="_blank" rel="noreferrer">
                book with Me ↗
              </a>
            </div>
          </div>
        </div>
      </section>      
      <section className="services" id="services">
        <header>
          
          <div>
            <p className="eyebrow">THE MENU</p>
            <h2>
              Pick your
              <br />
              <em>mood.</em>
            </h2>
          </div>
          <p>
            Every appointment includes a mini consultation, customized map, and
            aftercare guidance.
          </p>
        </header>
        {status === "loading" && <p className="svc-status">Loading services…</p>}
        {status === "error" && <p className="svc-status">Couldn't load services right now.</p>}
        {status === "ready" && currentService && (
        <div className="service-showcase">
          <div className="service-typography" aria-hidden="true">
            {currentService.name.split(" ")[0].toUpperCase().split("").map((char, index) => (
              <span key={index}>{char}</span>
            ))}
          </div>
          <div className="service-window">
            <BrowserBar label="MY LASH LOOKBOOK" />
            <div className="window-body">
              <button 
                className="nav-zone left-zone" 
                onClick={prevService} 
                aria-label="Previous Service"
                type="button"
              >
              <span className="nav-arrow">‹</span>
              </button> 
              <button 
                className="nav-zone right-zone" 
                onClick={nextService} 
                aria-label="Next Service"
                type="button"
              >
              <span className="nav-arrow">›</span>
              </button>
              <div className="polaroid-container">
                <div className="cute-star star-tl">✦</div>
                <div className="cute-star star-br">✧</div>
                <div className="bubbly-badge">{currentService.index}</div>
                <div className="polaroid">
                  <div className="polaroid-img-wrapper">
                    <img src={oshi} alt={currentService.name} />
                  </div>
                  <div className="polaroid-text">
                    <h3>{currentService.name}</h3>
                    <p>{currentService.description}</p>
                    <b>{currentService.price}</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}
        <div className="square-note">
          <span>READY WHEN YOU ARE</span>
          <br />
          <a className="pill dark" href="https://book.squareup.com/appointments/3wc7azcswyfz9o/location/LJPK0ZYBFY4MA/services?buttonTextColor=000000&color=e3bc9a&locale=en&referrer=so" target="_blank" rel="noreferrer">
            book your appointment ↗
          </a>
        </div>
      </section>
      <section className="gallery" id="gallery">
        <header>
          <div>
            <p className="eyebrow">THE LOOKBOOK</p>
            <h2>
              Recent
              <br />
              <em>muses.</em>
            </h2>
          </div>
          <p>
            Each set is personalized. These are only a few beautiful
            possibilities.
          </p>
        </header>
        <div className="gallery-grid">
          {instagramPostsStatus === "loading" && <p className="svc-status">Loading Instagram posts…</p>}
          {instagramPostsStatus === "error" && <p className="svc-status">Failed to load Instagram posts.</p>}
          {instagramPostsStatus === "ready" && posts.map((post, idx) => (   
            <InstagramEmbed url={post.url} caption={post.caption} />
          ))}
        </div>
      </section>
      <section className="policies" id="policies">
        <div>
          <p className="eyebrow">THE FINE PRINT</p>
          <h2>
            Kind to you.
            <br />
            <em>Clear for all.</em>
          </h2>
        </div>
        <div>
          {[
            [
              "Deposits",
              "A non-refundable deposit reserves your appointment and is applied to your service total.",
            ],
            [
              "Booking Etiquette",
              "Please give 24 hours’ notice so your appointment can be offered to someone else. Late Cancellations induces a 50% service fee.",
            ],
            [
              "Grace Period",
              "Arrive on time! A 10-minute grace period is offered for late arrivals. Otherwise, your appointment will be cancelled and the full service fee will be charged.",
            ],
            [
              "Aftercare",
              "Come with clean lashes, skip oil-based products, and let your new set have its moment. A $10 fee is issued otherwise",
            ],
          ].map(([title, text], i) => (
            <details open={i === 0} key={title}>
              <summary>
                {title}
                <b>+</b>
              </summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="contact" id="contact">
        <BrowserBar label="LET'S MAKE A DATE" />
        <div className="contact-body">
          <div>
            <p className="eyebrow">YOUR NEXT APPOINTMENT</p>
            <h2>
              Contact Me
              <br />
            </h2>
            <p>
              Questions, booking help, or a little lash advice? I’m one message
              away.
            </p>
          </div>
          <div className="contact-links">
            <a
              className="pill dark"
              href="https://book.squareup.com/appointments/3wc7azcswyfz9o/location/LJPK0ZYBFY4MA/services?buttonTextColor=000000&color=e3bc9a&locale=en&referrer=so"
              target="_blank"
              rel="noreferrer"
            >
              book with Me ↗
            </a>
            <a href="sms:+14697692232">Text Me ↗</a>
            <a href="mailto:beautyandbarbellls@gmail.com">beautyandbarbellls@gmail.com ↗</a>
            <a href="https://www.instagram.com/beautyandbarbellls/" target="_blank" rel="noreferrer">
              Instagram / @beautyandbarbellls ↗
            </a>
          </div>
        </div>
        <footer>
          © 2025 Beauty & Barbells <img className="lash-mark" src={logo} alt="Beauty & Barbells" /> MADE WITH CARE
        </footer>
      </section>
    </main>
  );
}
export default App;