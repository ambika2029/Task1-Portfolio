import './Contact.css';
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt
} from 'react-icons/fa';

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent('Portfolio Contact Message');
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );

    window.location.href =
      `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact-section" id="contact">

      <div className="section-heading">
        <h2>Contact <span style={{color:'#A66B45'}}>Me</span></h2>
        <p>Have a project or opportunity? Let's connect.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let's Talk!</h3>

          <p>
            Feel free to contact me for any opportunity,
            collaboration or query.
          </p>

          <div className="contact-item">
            <FaEnvelope />
            <span>pandeyambika398@gmail.com</span>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <span>+91 6386924115</span>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>Lucknow, Uttar Pradesh</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="5"
            required
          ></textarea>

          <button type="submit" className="primary-btn">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
