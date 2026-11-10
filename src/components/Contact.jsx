import logo from "../assets/logo.webp";
import { bookingUrl } from "../constants/site";
import BrowserBar from "./BrowserBar";

function Contact() {
  return (
    <section className="contact" id="contact">
      <BrowserBar label="Beauty & Barbell" />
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
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
          >
            book with me ↗
          </a>
          <a href="sms:+14697692232">Text Me ↗</a>
          <a href="mailto:beautyandbarbellls@gmail.com">
            beautyandbarbellls@gmail.com ↗
          </a>
          <a
            href="https://www.instagram.com/beautyandbarbellls/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram / @beautyandbarbellls ↗
          </a>
        </div>
      </div>
      <footer>
        © 2025 Beauty & Barbells{" "}
        <a href='#home'>
          <img className="lash-mark" src={logo} alt="Beauty & Barbells" /> 
        </a>
      </footer>
    </section>
  );
}
export default Contact;