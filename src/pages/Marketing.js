import { useEffect } from "react";

function Marketing() {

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
    <div className="marketing container">

      <div className="marketing-grid">

        {/* LEFT CONTENT */}
        <div className="marketing-content">

          <h1>Marketing Plan</h1>

          <p>
            Our marketing strategy is focused on building strong global connections,
            promoting high-quality products, and delivering consistent value to our clients.
          </p>

          <div className="marketing-item">
            <h3>Product</h3>
            <p>
              We offer premium quality products that meet international standards
              with strict quality control and certifications.
            </p>
          </div>

          <div className="marketing-item">
            <h3>Price</h3>
            <p>
              Competitive and transparent pricing through direct sourcing and
              optimized supply chain management.
            </p>
          </div>

          <div className="marketing-item">
            <h3>Promotion</h3>
            <p>
              Strategic global distribution through logistics partners and
              presence on major B2B platforms.
            </p>
          </div>

          <div className="marketing-item">
            <h3>Place</h3>
            <p>
              Strong global outreach via trade fairs, digital marketing,
              and long-term international partnerships.
            </p>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="marketing-image">
          <img
            src="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200&auto=format&fit=crop"
            alt="Marketing"
          />
        </div>

      </div>

    </div>
  );
}

export default Marketing;