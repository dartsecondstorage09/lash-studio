import { useState } from "react";
import oshi from "../assets/oshi.webp";
import { bookingUrl } from "../constants/site";
import { useServicesFromSheet } from "../useServicesFromSheet";
import BrowserBar from "./BrowserBar";

function Services() {
  const { services, status } = useServicesFromSheet();
  const [currentServiceIdx, setCurrentServiceIdx] = useState(0);
  const currentService = services[currentServiceIdx];
  const nextService = () =>
    setCurrentServiceIdx((current) => (current + 1) % services.length);
  const previousService = () =>
    setCurrentServiceIdx(
      (current) => (current - 1 + services.length) % services.length,
    );

  return (
    <section className="services" id="services">
      <header>
        <div>
          <p className="eyebrow">THE MENU</p>
          <h2>
            Explore
            <br />
            <em>services.</em>
          </h2>
        </div>
        <p>
          Every appointment includes a mini consultation, customized detailing, and
          aftercare guidance.
        </p>
      </header>
      {status === "loading" && <p className="svc-status">Loading services…</p>}
      {status === "error" && (
        <p className="svc-status">Couldn't load services right now.</p>
      )}
      {status === "ready" && currentService && (
        <div className="service-showcase">
          <div className="service-typography" aria-hidden="true">
            {currentService.name
              .split(" ")[0]
              .toUpperCase()
              .split("")
              .map((character, index) => (
                <span key={index}>{character}</span>
              ))}
          </div>
          <div className="service-window">
            <BrowserBar label="MY LASH LOOKBOOK" />
            <div className="window-body">
              <button
                className="nav-zone left-zone"
                onClick={previousService}
                aria-label="Previous service"
                type="button"
              >
                <span className="nav-arrow">‹</span>
              </button>
              <button
                className="nav-zone right-zone"
                onClick={nextService}
                aria-label="Next service"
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
                    <img
                      key={currentService.index}
                      src={currentService.image || oshi}
                      alt={currentService.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onLoad={() => console.log("Loaded:", currentService.name, currentService.image)}
                      onError={(e) => {
                      console.warn("Image failed:", e.currentTarget.src);
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = oshi;
                      }}
                    />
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
      {status === "ready" && services.length === 0 && (
        <div className="service-fallback">
          <p>
            Our service menu is being refreshed. Visit Square to view current
            availability and pricing.
          </p>
          <a
            className="pill dark"
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
          >
            view booking menu ↗
          </a>
        </div>
      )}
      <div className="square-note">
        <span>READY WHEN YOU ARE</span>
        <br />
        <a
          className="pill dark"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          book your appointment ↗
        </a>
      </div>
    </section>
  );
}
export default Services;
