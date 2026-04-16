import "../styles/style.css";
import { useEffect } from "react";

function Home() {

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach(el => observer.observe(el));
  }, []);

  return (
    <div className="hero">
      <div className="hero-content">
        <h1>GRINOZA GLOBAL TRADE</h1>
        <h2>Global Sourcing & Export Experts</h2>

        <p>
          Delivering quality products worldwide with trust,
          transparency, and precision.
        </p>

        <a href="#contact" className="btn">Contact Us</a>
      </div>
    </div>
  );
}

export default Home;