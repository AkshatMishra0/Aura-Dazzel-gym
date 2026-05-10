import Header from "@/components/Header";
import Footer from "@/components/Footer";

const trainers = [
  {
    initials: "RS",
    name: "RAHUL SHARMA",
    role: "STRENGTH & POWERLIFTING",
    cert: "Certified Strength Coach | Competition Prep",
    exp: "8 Years Experience",
    bio: "Rahul has trained over 200 athletes in Jabalpur. His programs focus on progressive overload, movement efficiency, and competition-ready strength.",
  },
  {
    initials: "PS",
    name: "PRIYA SINGH",
    role: "FUNCTIONAL FITNESS & YOGA",
    cert: "Mobility Specialist | Breathwork Coach",
    exp: "5 Years Experience",
    bio: "Priya blends mobility, stability, and conditioning to build resilient bodies. Expect precision, control, and sustainable energy.",
  },
  {
    initials: "VP",
    name: "VIKRAM PATEL",
    role: "CARDIO & WEIGHT LOSS",
    cert: "Fat Loss Systems | Endurance Programming",
    exp: "6 Years Experience",
    bio: "Vikram's transformation systems help members rebuild habits, improve conditioning, and reach confident body composition goals.",
  },
];

export default function TrainersPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section hero" style={{ minHeight: "70vh" }}>
          <div className="container hero-content">
            <div className="hero-lines">
              <span>MEET</span>
              <span>THE</span>
              <span>EXPERTS</span>
            </div>
            <div className="hero-sub">Professional coaching. Real results.</div>
            <div className="hero-desc">
              Our trainers specialize in strength, fat loss, mobility, and endurance. They
              focus on disciplined progression and safe technique for every member.
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#0f0f0f" }}>
          <div className="container">
            <div className="label">Coaches</div>
            <div className="section-title">YOUR TEAM</div>
            <div className="section-sub">
              Every coach is certified, hands-on, and dedicated to your progress.
            </div>
            <div className="grid-3">
              {trainers.map((trainer) => (
                <div key={trainer.name} className="card">
                  <div className="trainer-photo">{trainer.initials}</div>
                  <div className="trainer-name">{trainer.name}</div>
                  <div className="trainer-role">{trainer.role}</div>
                  <div className="trainer-cert">{trainer.cert}</div>
                  <div className="trainer-exp">{trainer.exp}</div>
                  <div className="card-desc">{trainer.bio}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
