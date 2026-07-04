import { useState } from "react";

function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !email || !phone || !message) {
            alert("Please fill all fields.");
            return;
        }

        if (phone.length !== 10) {
            alert("Phone number must contain exactly 10 digits.");
            return;
        }

        setSuccess("✅ Message sent successfully!");

        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
    };

    return (
        <section className="contact" id="contact">
            <div className="contact-container">

                {/* Left Side */}
                <div className="contact-info">
                    <h4>Get In Touch</h4>
                    <h2>Contact Us</h2>

                    <p>
                        We provide advanced lifting solutions, crane systems,
                        hoists and industrial services.
                    </p>

                    <div className="info-box">
                        <h3>📍 Address</h3>
                        <p>Coimbatore, Tamil Nadu, India</p>
                    </div>

                    <div className="info-box">
                        <h3>📞 Phone</h3>
                        <p>+91 XXXXX XXXXX</p>
                    </div>

                    <div className="info-box">
                        <h3>✉ Email</h3>
                        <p>info@vectorlifting.com</p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="contact-form">
                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            placeholder="Your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Phone Number"
                            value={phone}
                            maxLength={10}
                            onChange={(e) =>
                                setPhone(e.target.value.replace(/\D/g, ""))
                            }
                        />

                        <textarea
                            rows={6}
                            placeholder="Your Message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        ></textarea>

                        <button type="submit">
                            Send Message
                        </button>

                        {success && (
                            <p
                                style={{
                                    color: "green",
                                    marginTop: "20px",
                                    fontWeight: "bold"
                                }}
                            >
                                {success}
                            </p>
                        )}

                    </form>
                </div>

            </div>
        </section>
    );
}

export default Contact;