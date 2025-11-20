import React from "react";

function Contact() {
  const showHiringAlert = () => {
    alert(
      "If You Want To Join The Family Dont Hesitate To Send Ur CV At slaymani225@gmail.com"
    );
  };

  return (
    <div className="contact-section">
      <header>
        <div className="logo">
          <img src="/logo.png" alt="logo" width="400px" />
        </div>
      </header>

      <h1>Contact Us</h1>

      <p>
        We would love to hear from you! If you have any questions, feedback, or
        inquiries, please feel free to reach out to us using the contact details
        below:
      </p>

      <h2>Visit Our Shop</h2>
      <p>lebanon, beirut, Quzai</p>

      <h2>Give Us a Call</h2>
      <p>Phone: +961 71142984</p>

      <h2>Send Us an Email</h2>
      <p>Email: slaymani225@gmail.com</p>

      <h2>Follow Us on Social Media</h2>

      <p>
        <a
          href="https://www.facebook.com/nidal.slaymani.98/"
          target="_blank"
          rel="noreferrer"
          style={{ color: "blue" }}
        >
          <i className="fab fa-facebook-f" style={{ marginRight: "6px" }}></i>
          Facebook
        </a>
        <br />
        <a
          href="https://www.instagram.com/nidal__sulaimani/"
          target="_blank"
          rel="noreferrer"
          style={{ color: "red" }}
        >
          <i className="fab fa-instagram" style={{ marginRight: "6px" }}></i>
          Instagram
        </a>
        <br />
      </p>

      <div id="alertMessage" onClick={showHiringAlert}>
        WE ARE HIRING
      </div>
    </div>
  );
}

export default Contact;
