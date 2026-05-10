"use client";

import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const revealElements = Array.from(
      document.querySelectorAll(".reveal")
    ) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    revealElements.forEach((el) => observer.observe(el));

    const stats = Array.from(
      document.querySelectorAll("[data-count]")
    ) as HTMLElement[];
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const target = Number(el.dataset.count || "0");
          const suffix = el.dataset.suffix || "";
          const duration = 2000;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(target * eased);
            el.textContent = `${value}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
          };

          requestAnimationFrame(step);
          statObserver.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    stats.forEach((stat) => statObserver.observe(stat));

    const onScroll = () => {
      const hero = document.querySelector(".hero") as HTMLElement | null;
      if (!hero) return;
      hero.style.setProperty("--glow-y", `${-window.scrollY * 0.1}px`);
      hero.style.setProperty("--glow-x", `${window.scrollY * 0.05}px`);
    };
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero-content">
            <div className="hero-lines reveal">
              <span>AURA</span>
              <span>DAZZLE</span>
              <span>FITNESS</span>
            </div>
            <div className="hero-sub reveal">
              Jabalpur's Most Elite Training Ground - Where Legends Are Forged
            </div>
            <div className="hero-desc reveal">
              A premium, performance-first facility built for strength, endurance, and
              transformation. Private coaching, precision programming, and an atmosphere
              that turns goals into results.
            </div>
            <div className="hero-badges reveal">
              <div className="hero-badge">5.0 Google Rated</div>
              <div className="hero-badge">Free Trial Session</div>
              <div className="hero-badge">Certified Coaches</div>
              <div className="hero-badge">Open Mon-Sat</div>
            </div>
            <div className="hero-actions reveal">
              <Link className="btn" href="/plans">
                Join Now
              </Link>
              <Link className="btn btn-outline" href="/contact">
                Take a Tour
              </Link>
            </div>
          </div>
          <a href="#ticker" className="hero-chevron" aria-label="Scroll down" />
        </section>

        <section className="ticker" id="ticker">
          <div className="ticker-track">
            <span>
              NOW OPEN MON-SAT | 5:00 AM TO 11:30 PM | JABALPUR'S #1 RATED GYM |
              MALE AND FEMALE FRIENDLY | CALL +91 76975 67111 | ANAND NAGAR |
              ADHARTAL | FREE TRIAL SESSION | RATED 5 STARS ON GOOGLE
            </span>
            <span>
              NOW OPEN MON-SAT | 5:00 AM TO 11:30 PM | JABALPUR'S #1 RATED GYM |
              MALE AND FEMALE FRIENDLY | CALL +91 76975 67111 | ANAND NAGAR |
              ADHARTAL | FREE TRIAL SESSION | RATED 5 STARS ON GOOGLE
            </span>
          </div>
        </section>

        <section className="section stats">
          <div className="container stats">
            <div className="stat reveal">
              <div className="stat-number" data-count="500" data-suffix="+">
                0
              </div>
              <div className="stat-label">Active Members</div>
            </div>
            <div className="stat reveal">
              <div className="stat-number" data-count="5" data-suffix=".0">
                0
              </div>
              <div className="stat-label">Google Rating</div>
            </div>
            <div className="stat reveal">
              <div className="stat-number" data-count="18" data-suffix="+ Hrs">
                0
              </div>
              <div className="stat-label">Open Daily</div>
            </div>
            <div className="stat reveal">
              <div className="stat-number" data-count="2" data-suffix="+ Yrs">
                0
              </div>
              <div className="stat-label">Of Excellence</div>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#080808" }}>
          <div className="container">
            <div className="label">Our Story</div>
            <div className="section-title reveal">NOT JUST A GYM. A MOVEMENT.</div>
            <div className="section-sub reveal">
              Aura Dazzle Fitness was built for people who refuse average. We combine
              elite coaching, structured programming, and a culture of discipline to turn
              training into transformation.
            </div>
            <div className="grid-3">
              {[
                {
                  title: "Performance Culture",
                  desc: "Every session is built on focus, intensity, and measurable progress.",
                },
                {
                  title: "Inclusive Energy",
                  desc: "Comfortable spaces for male and female members with a community-first vibe.",
                },
                {
                  title: "Precision Coaching",
                  desc: "Certified trainers guide every rep with form correction and progression.",
                },
              ].map((item) => (
                <div key={item.title} className="card reveal">
                  <div className="card-title">{item.title}</div>
                  <div className="card-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#0f0f0f" }}>
          <div className="container">
            <div className="label">World-Class</div>
            <div className="section-title reveal">FACILITIES</div>
            <div className="section-sub reveal">
              Every zone is engineered for performance with premium equipment, clean lines,
              and the flow of a world-class training floor.
            </div>
            <div className="grid-3">
              {[
                {
                  title: "HEAVY LIFTING ZONE",
                  desc: "Calibrated bars, power racks, and precision cables for serious strength athletes.",
                },
                {
                  title: "CARDIO FLOOR",
                  desc: "Treadmills, spin bikes, and rowers tuned for fat loss and endurance gains.",
                },
                {
                  title: "PERSONAL TRAINING",
                  desc: "One-on-one coaching with measurable weekly progress and form correction.",
                },
                {
                  title: "GROUP CLASSES",
                  desc: "HIIT, Zumba, yoga, and functional conditioning for every level.",
                },
                {
                  title: "LOCKER ROOMS",
                  desc: "Secure, clean locker facilities with separate sections for male and female members.",
                },
                {
                  title: "NUTRITION GUIDANCE",
                  desc: "Diet and supplement strategy aligned to your training phase and goals.",
                },
              ].map((item) => (
                <div key={item.title} className="card reveal">
                  <div className="card-title">{item.title}</div>
                  <div className="card-desc">{item.desc}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "32px" }}>
              <Link className="btn btn-outline" href="/facilities">
                View All Facilities
              </Link>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#080808" }}>
          <div className="container">
            <div className="label">Choose Your</div>
            <div className="section-title reveal">BATTLE PLAN</div>
            <div className="section-sub reveal">
              Transparent pricing, premium value, and membership tiers that fit your goals.
            </div>
            <div className="grid-3">
              <div className="plan-card reveal">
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
                  <Link className="btn btn-outline" href="/contact">Get Started</Link>
                </div>
              </div>
              <div className="plan-card popular reveal">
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
                  <Link className="btn" href="/contact">Join Now</Link>
                </div>
              </div>
              <div className="plan-card reveal">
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
                  <Link className="btn btn-outline" href="/contact">Get Started</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#0f0f0f" }}>
          <div className="container">
            <div className="label">Meet The</div>
            <div className="section-title reveal">EXPERTS</div>
            <div className="section-sub reveal">
              Real coaches. Proven results. Our team guides every level - from first-time
              lifters to competitive athletes.
            </div>
            <div className="grid-3">
              {[
                {
                  initials: "RS",
                  name: "RAHUL SHARMA",
                  role: "STRENGTH & POWERLIFTING",
                  cert: "Certified Strength Coach | Competition Prep",
                  exp: "8 Years Experience",
                  bio: "Rahul has trained over 200 athletes in Jabalpur, specializing in progressive overload and competition prep.",
                },
                {
                  initials: "PS",
                  name: "PRIYA SINGH",
                  role: "FUNCTIONAL FITNESS & YOGA",
                  cert: "Mobility Specialist | Breathwork Coach",
                  exp: "5 Years Experience",
                  bio: "Priya brings balance and precision to every session, blending mobility work with high-intensity functional training.",
                },
                {
                  initials: "VP",
                  name: "VIKRAM PATEL",
                  role: "CARDIO & WEIGHT LOSS",
                  cert: "Fat Loss Systems | Endurance Programming",
                  exp: "6 Years Experience",
                  bio: "Vikram's transformation programs have helped hundreds of members achieve their body composition goals.",
                },
              ].map((trainer) => (
                <div key={trainer.name} className="card reveal">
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

        <section className="section" style={{ background: "#080808" }}>
          <div className="container">
            <div className="label">What Members Say</div>
            <div className="section-title reveal">REAL RESULTS. REAL PEOPLE.</div>
            <div className="section-sub reveal">
              Thousands of workouts, hundreds of transformations, and a culture that keeps
              members coming back stronger.
            </div>
            <div className="grid-3">
              {[
                {
                  name: "ANKIT M.",
                  quote:
                    "I have been a member for over a year now and I can genuinely say this is the best decision I made for my fitness. The equipment is top notch and the trainers actually care about your progress.",
                },
                {
                  name: "SNEHA R.",
                  quote:
                    "Good atmosphere and decent gym vibes for both male and female members. The staff is incredibly supportive and the environment motivates you to push harder every single day.",
                },
                {
                  name: "ROHIT K.",
                  quote:
                    "Best gym in Jabalpur hands down. Excellent service, clean facilities, professional trainers. Aura Dazzle has completely transformed how I train.",
                },
              ].map((review) => (
                <div key={review.name} className="testimonial-card reveal">
                  <div className="testimonial-stars">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <svg key={idx} viewBox="0 0 20 20">
                        <path d="M10 1.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L10 14.7 4.8 17.5l1-5.8L1.5 7.6l5.9-.8z" />
                      </svg>
                    ))}
                  </div>
                  <div className="testimonial-quote">"{review.quote}"</div>
                  <div className="testimonial-name">{review.name}</div>
                  <div className="testimonial-meta">Google Review</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#0f0f0f" }}>
          <div className="container">
            <div className="label">Weekly</div>
            <div className="section-title reveal">SCHEDULE</div>
            <div className="section-sub reveal">
              Structured classes across the week with open gym access to train when it suits you.
            </div>
            <div className="schedule-wrap reveal">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Mon</th>
                    <th>Tue</th>
                    <th>Wed</th>
                    <th>Thu</th>
                    <th>Fri</th>
                    <th>Sat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>5:00 AM</td>
                    <td className="class-name">Morning HIIT</td>
                    <td className="class-name">Morning HIIT</td>
                    <td className="class-name">Yoga Flow</td>
                    <td className="class-name">Morning HIIT</td>
                    <td className="class-name">Yoga Flow</td>
                    <td>Open Gym</td>
                  </tr>
                  <tr>
                    <td>7:00 AM</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                  </tr>
                  <tr>
                    <td>9:00 AM</td>
                    <td className="class-name">Zumba</td>
                    <td>Open Gym</td>
                    <td className="class-name">Zumba</td>
                    <td>Open Gym</td>
                    <td className="class-name">Zumba</td>
                    <td>Open Gym</td>
                  </tr>
                  <tr>
                    <td>6:00 PM</td>
                    <td className="class-name">Strength Class</td>
                    <td className="class-name">Cardio Burn</td>
                    <td className="class-name">Strength Class</td>
                    <td className="class-name">Cardio Burn</td>
                    <td className="class-name">Strength Class</td>
                    <td>Open Gym</td>
                  </tr>
                  <tr>
                    <td>8:00 PM</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                    <td>Open Gym</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "#080808" }}>
          <div className="container">
            <div className="label">Find Us</div>
            <div className="section-title reveal">COME TRAIN WITH US</div>
            <div className="section-sub reveal">
              Walk in today or book a free trial. We will design a starter plan around your goals and schedule.
            </div>
            <div style={{ marginTop: "28px" }}>
              <Link className="btn" href="/contact">Book Free Trial</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
