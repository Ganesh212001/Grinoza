import { useEffect } from "react";
import images from "../assets/images.jpeg";

function Organization() {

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
    <div className="organization container">

      <h1 className="org-title">Our Leadership</h1>

      <div className="team-grid">

        {/* CARD 1 */}
        <div className="team-card">
          <img
            src={images}
            alt="Jayesh S Patil"
          />
          <h3>Jayesh S Patil</h3>
          <p className="role">Managing Director</p>
          <p>
            Focuses on building long-term international partnerships and
            expanding global market reach.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="team-card">
          <img
            src={images}
            alt="Deval S Devre"
          />
          <h3>Deval S Devre</h3>
          <p className="role">Executive Director</p>
          <p>
            Dedicated to ensuring product excellence and seamless logistics
            management.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Organization;