import { useEffect } from "react";

function Philosophy() {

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
    <div className="philosophy-section">

      <div className="philosophy-overlay">

        <div className="philosophy-content">

          <h1>Our Philosophy</h1>

          <p className="highlight-text">
            Bridging Borders with Integrity
          </p>

          <p>
            At Grinoza Global Trade, our philosophy is built on the pillars of 
            Trust, Transparency, and Timeliness. We believe that global trade 
            is not just about moving goods, but about building long-term 
            relationships.
          </p>

          <p>
            Our focus is to deliver value to our partners by ensuring that every 
            product meets international standards and every commitment is 
            honored on time.
          </p>

          <p>
            We grow when our clients grow — and that belief drives everything we do.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Philosophy;