"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [toast, setToast] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      goal: String(formData.get("goal") || ""),
      time: String(formData.get("time") || ""),
      message: String(formData.get("message") || ""),
    };

    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      form.reset();
      setToast("Thanks! Your free trial request is in. We will call you shortly.");
      setTimeout(() => setToast(null), 3500);
    } else {
      setToast("Sorry, something went wrong. Please call us directly.");
      setTimeout(() => setToast(null), 3500);
    }
  };

  return (
    <>
      <Header />
      <main>
        <section className="section hero" style={{ minHeight: "70vh" }}>
          <div className="container hero-content">
            <div className="hero-lines">
              <span>COME</span>
              <span>TRAIN</span>
              <span>WITH US</span>
            </div>
            <div className="hero-sub">Balhara Dairy, Anand Nagar, Adhartal</div>
            <div className="hero-desc">
              Book a free trial or walk in today. Open Monday to Saturday, 5:00 AM to 11:30 PM.
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#080808" }}>
          <div className="container">
            <div className="label">Find Us</div>
            <div className="section-title">CONTACT AURA DAZZLE</div>
            <div className="section-sub">
              Balhara Dairy, Anand Nagar, Adhartal, Jabalpur, Madhya Pradesh 482004. Phone: +91 76975 67111.
            </div>
            <div className="contact-grid" style={{ marginTop: "40px" }}>
              <div>
                <div className="contact-info">
                  <div>
                    <svg viewBox="0 0 24 24"><path d="M12 2c4 0 7 3 7 7 0 5-7 13-7 13S5 14 5 9c0-4 3-7 7-7zm0 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></svg>
                    Balhara Dairy, Anand Nagar, Adhartal, Jabalpur, Madhya Pradesh 482004
                  </div>
                  <div>
                    <svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2l3.6 1.2a1 1 0 0 1 .7 1v3.6a1 1 0 0 1-1 1C10.3 22.8 1.2 13.7 1.2 2.2a1 1 0 0 1 1-1h3.6a1 1 0 0 1 1 .7l1.2 3.6a1 1 0 0 1-.2 1z" /></svg>
                    <a href="tel:+917697567111">+91 76975 67111</a>
                  </div>
                  <div>
                    <svg viewBox="0 0 24 24"><path d="M12 6v6l4 2" /><circle cx="12" cy="12" r="9" /></svg>
                    Mon-Sat 5:00 AM - 11:30 PM / Sunday Closed
                  </div>
                  <div>
                    <svg viewBox="0 0 24 24"><path d="M12 2l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 14.7 4.8 17.5l1-5.8L1.5 7.6l5.9-.8z" /></svg>
                    5.0 on Google Maps
                  </div>
                </div>
                <div className="contact-buttons">
                  <a className="btn" href="tel:+917697567111">Call Now</a>
                  <a className="btn btn-outline" href="https://wa.me/917697567111" target="_blank" rel="noopener">WhatsApp Us</a>
                </div>
                <form className="contact-form" onSubmit={onSubmit}>
                  <div className="form-row">
                    <input className="input" name="name" placeholder="Full name" required />
                    <input className="input" name="phone" placeholder="Phone number" required />
                  </div>
                  <div className="form-row">
                    <select className="input" name="goal" required defaultValue="">
                      <option value="" disabled>Select your goal</option>
                      <option>Fat loss</option>
                      <option>Strength and muscle</option>
                      <option>Endurance and stamina</option>
                      <option>General fitness</option>
                    </select>
                    <select className="input" name="time" required defaultValue="">
                      <option value="" disabled>Preferred time</option>
                      <option>Morning (5:00 AM - 10:00 AM)</option>
                      <option>Afternoon (12:00 PM - 4:00 PM)</option>
                      <option>Evening (5:00 PM - 9:30 PM)</option>
                    </select>
                  </div>
                  <textarea className="input" name="message" rows={3} placeholder="Tell us your training history and any injuries" />
                  <button className="btn" type="submit">Book Free Trial</button>
                  <div className="form-note">We will confirm your slot within the same day.</div>
                </form>
              </div>
              <div>
                <iframe
                  className="map"
                  title="Aura Dazzle Fitness Location"
                  src="https://www.google.com/maps?q=Aura%20Dazzle%20Fitness%20Adhartal%20Jabalpur&output=embed"
                  style={{ width: "100%", height: "420px", border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {toast && <div className="toast show">{toast}</div>}
    </>
  );
}
