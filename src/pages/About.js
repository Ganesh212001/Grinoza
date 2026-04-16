import { useEffect } from "react";

function About() {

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
     <div className="about container">

      <div className="about-grid">

        {/* IMAGE */}
        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1509395176047-4a66953fd231?q=80&w=1200&auto=format&fit=crop"
            alt="Global Trade"
          />
        </div>

        {/* TEXT */}
        <div className="about-content">
          <h1>About Us</h1>

          <p>
            Welcome to Grinoza Global Trade, a premier global sourcing and export 
            house based in India. We pride ourselves on being a dynamic and 
            client-centric partner that goes beyond a fixed product list.
          </p>

          <p>
            Our core strength lies in understanding your unique requirements and 
            sourcing the highest quality products tailored specifically to your needs.
            We believe that every market has its own demands, and we adapt accordingly.
          </p>

          <p>
            Instead of offering a standard catalog, we provide customized sourcing 
            solutions across multiple industries including pharmaceutical formulations,
            agricultural commodities, and industrial goods.
          </p>

          <p>
            With a strong network of certified manufacturers across India, we ensure 
            precision, reliability, and timely delivery for every order we fulfill.
          </p>

        </div>

      </div>

    </div>
  );
}

export default About;