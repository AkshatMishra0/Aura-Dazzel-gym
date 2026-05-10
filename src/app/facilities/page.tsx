import Header from "@/components/Header";
import Footer from "@/components/Footer";

const facilities = [
  {
    title: "HEAVY LIFTING ZONE",
    desc: "Calibrated bars, power racks, and cable stations for progressive overload and strength gains.",
  },
  {
    title: "CARDIO FLOOR",
    desc: "Treadmills, spin bikes, ellipticals, and rowers built for endurance and fat loss.",
  },
  {
    title: "PERSONAL TRAINING",
    desc: "Focused 1-on-1 coaching with individualized plans and form correction.",
  },
  {
    title: "GROUP CLASSES",
    desc: "HIIT, Zumba, yoga, and functional fitness sessions for all levels.",
  },
  {
    title: "LOCKER ROOMS",
    desc: "Separate, secure locker sections for male and female members with clean facilities.",
  },
  {
    title: "NUTRITION GUIDANCE",
    desc: "Diet strategy and supplement support aligned to your training phase.",
  },
  {
    title: "RECOVERY ZONE",
    desc: "Stretching and mobility corner to improve movement quality and reduce injury risk.",
  },
  {
    title: "FUNCTIONAL TURF",
    desc: "Sprint lanes, sled pushes, and agility training for athletic performance.",
  },
  {
    title: "WELLNESS DESK",
    desc: "Progress check-ins, habit coaching, and wellness accountability.",
  },
];

export default function FacilitiesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section hero" style={{ minHeight: "70vh" }}>
          <div className="container hero-content">
            <div className="hero-lines">
              <span>WORLD</span>
              <span>CLASS</span>
              <span>FACILITIES</span>
            </div>
            <div className="hero-sub">Built for power, performance, and progress</div>
            <div className="hero-desc">
              Every zone is engineered to help you train harder, recover smarter, and stay
              consistent. Premium equipment, clean spaces, and a relentless standard.
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#0f0f0f" }}>
          <div className="container">
            <div className="label">Inside Aura</div>
            <div className="section-title">THE TRAINING FLOOR</div>
            <div className="section-sub">
              Explore the zones that make Aura Dazzle the most complete training destination in Jabalpur.
            </div>
            <div className="grid-3">
              {facilities.map((item) => (
                <div key={item.title} className="card">
                  <div className="card-title">{item.title}</div>
                  <div className="card-desc">{item.desc}</div>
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
