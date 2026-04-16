import { useEffect } from "react";

function MissionVision() {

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
    <div className="mission-section">

      <div className="mission-overlay">

        <div className="mission-content">

          <h1>Mission & Vision</h1>

          {/* MISSION */}
          <div className="mission-card">
            <h2>Our Mission</h2>
            <p>
              Our mission is to provide superior quality and cost-effective 
              end-to-end export services. We are dedicated to connecting local 
              excellence with global opportunities by ensuring on-time delivery, 
              transparency, and reliability in every shipment.
            </p>

            <p>
              We focus on building long-term relationships with our clients by 
              continuously improving our services and exceeding expectations 
              through commitment and trust.
            </p>
          </div>

          {/* VISION */}
          <div className="mission-card">
            <h2>Our Vision</h2>
            <p>
              To be a globally recognized leader in the export industry, known 
              for setting benchmarks in quality and ethical trading.
            </p>

            <p>
              We aim to achieve sustainable growth and become the preferred 
              partner for international buyers by bridging the gap between 
              world-class products and global markets by 2030.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default MissionVision;