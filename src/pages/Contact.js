import { useEffect } from "react";

function Contact() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="contact container">
      <h1 className="contact-title">Contact Us</h1>

      <div className="contact-grid">
        {/* LEFT - FORM */}
        <div className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Mobile Number" />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button>Send Message</button>
        </div>

        {/* RIGHT - INFO + MAP */}
        <div className="contact-info">
          <h3>Get in Touch</h3>

          <p>
            <strong>Email:</strong> grinozagt@gmail.com
          </p>
          <p>
            <strong>Phone:</strong> +91 8780681441
          </p>
          <p>
            <strong>Phone:</strong> +91 9510013318
          </p>

          <p>
            <strong>Address:</strong>
            <br />
            A-1 505 Prayosha Impress,
            <br />
            Beside Millennium Park,
            <br />
            Dindoli, Surat, Gujarat, India
          </p>

          {/* MAP */}
          <div className="map">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Surat,Gujarat&output=embed"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
