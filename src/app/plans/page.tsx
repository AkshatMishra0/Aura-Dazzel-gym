import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PlansPage() {
  return (
    <>
      <Header />
      <main>
        <section className="section hero" style={{ minHeight: "70vh" }}>
          <div className="container hero-content">
            <div className="hero-lines">
              <span>CHOOSE</span>
              <span>YOUR</span>
              <span>PLAN</span>
            </div>
            <div className="hero-sub">Transparent pricing. Premium value.</div>
            <div className="hero-desc">
              Start strong and stay consistent. Every plan gives you the Aura Dazzle training
              experience, with premium upgrades for serious athletes.
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#080808" }}>
          <div className="container">
            <div className="label">Membership</div>
            <div className="section-title">BATTLE PLANS</div>
            <div className="section-sub">
              Pick the plan that matches your goals and schedule. Upgrade anytime.
            </div>
            <div className="grid-3">
              <div className="plan-card">
                <div className="plan-title">MONTHLY</div>
                <div className="plan-price">₹999 <span>/mo</span></div>
                <div className="plan-divider" />
                <div className="plan-features">
                  <div><span>•</span>Unlimited gym access</div>
                  <div><span>•</span>Locker and shower access</div>
                  <div><span>•</span>Baseline fitness assessment</div>
                  <div><span>•</span>Access Mon-Sat 5AM-11:30PM</div>
                </div>
                <div style={{ marginTop: "28px" }}>
                  <a className="btn btn-outline" href="/contact">Get Started</a>
                </div>
              </div>
              <div className="plan-card popular">
                <div className="plan-badge">MOST POPULAR</div>
                <div className="plan-title" style={{ color: "var(--gold)" }}>QUARTERLY</div>
                <div className="plan-price" style={{ color: "var(--text)" }}>₹2499 <span>/3 mo</span></div>
                <div className="plan-divider" />
                <div className="plan-features">
                  <div><span>•</span>Everything in Monthly</div>
                  <div><span>•</span>Personal trainer consultation</div>
                  <div><span>•</span>Nutrition strategy session</div>
                  <div><span>•</span>Priority equipment access</div>
                  <div><span>•</span>Progress tracking and plan updates</div>
                </div>
                <div style={{ marginTop: "28px" }}>
                  <a className="btn" href="/contact">Join Now</a>
                </div>
              </div>
              <div className="plan-card">
                <div className="plan-title">ANNUAL</div>
                <div className="plan-price">₹7999 <span>/yr</span></div>
                <div className="save-pill">SAVE 33%</div>
                <div className="plan-divider" />
                <div className="plan-features">
                  <div><span>•</span>Everything in Quarterly</div>
                  <div><span>•</span>Unlimited personal training sessions</div>
                  <div><span>•</span>Monthly body composition analysis</div>
                  <div><span>•</span>Guest passes x4 per year</div>
                  <div><span>•</span>Aura Dazzle merchandise kit</div>
                </div>
                <div style={{ marginTop: "28px" }}>
                  <a className="btn btn-outline" href="/contact">Get Started</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
