import oshi from "./assets/oshi.webp";
import { useServicesFromSheet } from "./useServicesFromSheet";
import { useInstagramPostsFromSheet } from "./useInstagramPostsFromSheet";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Policies from "./components/Policies";
import Contact from "./components/Contact";

function App() {
  return (
    <main>
      <Navbar />
      <Home />
      <About />
      <Services />
      <Gallery />
      <Policies />
      <Contact />
    </main>
  );
}

export default App;