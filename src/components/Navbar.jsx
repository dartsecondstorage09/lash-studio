import logo from "../assets/logo.webp";
import { bookingUrl } from "../constants/site";

function Navbar() {
  return (
    <nav>
      <a className="brand" href="#home">
        <img src={logo} alt="Beauty & Barbells" />
      </a>
      <div className="links">
        <a href="#about">about</a>
        <a href="#services">services</a>
        <a href="#gallery">gallery</a>
        <a href="#policies">policies</a>
        <a href="#contact">contact</a>
      </div>
      <a className="book" href={bookingUrl} target="_blank" rel="noreferrer">
        book now ↗
      </a>
    </nav>
  );
}
export default Navbar;