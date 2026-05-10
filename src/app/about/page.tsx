import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section hero" style={{ minHeight: "70vh" }}>
          <div className="container hero-content">
            <div className="hero-lines">
              <span>NOT JUST</span>
              <span>A GYM</span>
              <span>A MOVEMENT</span>
            </div>
            <div className="hero-sub">Built in Jabalpur for relentless progress</div>
            <div className="hero-desc">
              Aura Dazzle Fitness is a premium training environment located at Balhara Dairy,
              Anand Nagar, Adhartal. We deliver high-performance coaching, premium equipment,
              and a culture that turns goals into measurable results.
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#0f0f0f" }}>
          <div className="container">
            <div className="label">Our Story</div>
            <div className="section-title">WHY WE EXIST</div>
            <div className="section-sub">
              We created Aura Dazzle to give Jabalpur a world-class training floor that feels
              powerful, inclusive, and professional. Every inch is designed to elevate your
              performance, from the strength zone to recovery and coaching spaces.
            </div>
            <div className="grid-3">
              {[
                {
                  title: "Elite Equipment",
                  desc: "Premium free weights, racks, and cardio equipment chosen for durability and results.",
                },
                {
                  title: "Certified Coaches",
                  desc: "Experienced trainers with a structured approach to form, safety, and progression.",
                },
                {
                  title: "Community Focus",
                  desc: "A motivating, respectful culture for male and female members at every level.",
                },
              ].map((item) => (
                <div key={item.title} className="card">
                  <div className="card-title">{item.title}</div>
                  <div className="card-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#080808" }}>
          <div className="container">
            <div className="label">Location</div>
            <div className="section-title">VISIT AURA DAZZLE</div>
            <div className="section-sub">
              Balhara Dairy, Anand Nagar, Adhartal, Jabalpur, Madhya Pradesh 482004. Open
              Monday to Saturday from 5:00 AM to 11:30 PM.
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
