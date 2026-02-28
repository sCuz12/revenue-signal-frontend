import "./styles.css";

const steps = [
  "Create a smart link that tracks full-funnel attribution.",
  "Share it in X, Indie Hackers, newsletters, Reddit, Slack, or Discord.",
  "Connect Stripe in seconds to sync signups, MRR, churn, and LTV.",
  "See real revenue by community and by influencer—no more guessing."
];

const benefits = [
  { title: "Revenue per community", copy: "Know which threads and channels convert to paid users." },
  { title: "MRR per influencer", copy: "See dollars from shout-outs, podcasts, and newsletter mentions." },
  { title: "Churn & LTV by source", copy: "Spot sticky audiences and cut sources that churn fast." },
  { title: "Referrer leaderboards", copy: "Rank top referrers weekly so you double down on winners." }
];

const differentiators = [
  "Not a shortlink tool",
  "Not vanity analytics",
  "Built for revenue, not clicks"
];

const audiences = ["Indie hackers", "Micro-SaaS founders", "Build-in-public creators"];

function App() {
  return (
    <div className="page">
      <nav className="nav">
        <div className="logo">
          <span className="logo-mark">RS</span>
          RevenueSignal
        </div>
        <div className="actions">
          <a className="btn btn-ghost" href="#how-it-works">See how it works</a>
          <a className="btn btn-primary" href="#beta">Join the beta</a>
        </div>
      </nav>

      <main className="container">
        {/* Hero */}
        <section className="section hero">
          <div className="section-header">
            <div className="eyebrow">Communities → MRR</div>
            <h1>Know which communities actually grow your MRR.</h1>
            <p className="subhead">
              RevenueSignal follows every click to Stripe revenue so you stop guessing which posts, threads, or shout-outs
              actually make money.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#beta">Join the beta</a>
              <a className="btn btn-ghost" href="#how-it-works">See how it works</a>
            </div>
            <div className="meta">
              <span className="pill">Stripe-first</span>
              <span>Built for indie hackers and early-stage SaaS</span>
              <span>Revenue &gt; clicks</span>
            </div>
          </div>

          <div className="grid hero-card">
            <div className="meta">
              <span className="pill">Live preview</span>
              <span>Beta cohort</span>
              <span>Community ROI</span>
            </div>
            <h3>See MRR by community at a glance</h3>
            <div className="grid grid-2">
              <div className="card">
                <h3>$14,200 MRR</h3>
                <p>Indie Hackers + X · last 30 days</p>
              </div>
              <div className="card">
                <h3>6.4% churn</h3>
                <p>Audience from founder newsletters</p>
              </div>
              <div className="card">
                <h3>Top referrer</h3>
                <p>@buildinpublic · $3,120 MRR · 2.1% churn</p>
              </div>
              <div className="card">
                <h3>Winner</h3>
                <p>Reddit r/SaaS &gt; Slack #founders · +38% LTV</p>
              </div>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="section">
          <div className="section-header">
            <div className="eyebrow">Problem</div>
            <h2>Founders post everywhere. Stripe shows revenue… but not the “where”.</h2>
            <p className="subhead">
              Likes and clicks feel nice, but they don’t pay you. Without community-level attribution, you keep guessing, waste
              time on the wrong channels, and miss the few that actually move MRR.
            </p>
          </div>
        </section>

        {/* Solution */}
        <section className="section split" id="how-it-works">
          <div>
            <div className="section-header">
              <div className="eyebrow">Solution</div>
              <h2>RevenueSignal in four clear steps.</h2>
              <p className="subhead">Set it up once. Keep posting. See MRR by source automatically.</p>
            </div>
            <div className="steps">
              {steps.map((step) => (
                <div className="step" key={step}>
                  {step}
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3>One link, full journey</h3>
            <p>Drop one link anywhere. RevenueSignal follows visitors to signup, Stripe payment, and retention—so you see revenue, not CTR.</p>
            <ul className="list">
              <li>
                <span className="dot" />
                UTM cleanup handled for you
              </li>
              <li>
                <span className="dot" />
                Works with any landing page
              </li>
              <li>
                <span className="dot" />
                Zero-code Stripe connect
              </li>
            </ul>
          </div>
        </section>

        {/* Benefits */}
        <section className="section">
          <div className="section-header">
            <div className="eyebrow">Key benefits</div>
            <h2>Revenue dashboards built for community-led growth.</h2>
          </div>
          <div className="grid grid-2">
            {benefits.map((item) => (
              <div className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Differentiators */}
        <section className="section">
          <div className="section-header">
            <div className="eyebrow">How it’s different</div>
            <h2>Not another link shortener. Not vanity analytics.</h2>
            <p className="subhead">Every chart starts and ends with revenue, churn, and LTV—not clicks.</p>
          </div>
          <div className="grid grid-3">
            {differentiators.map((item) => (
              <div className="card" key={item}>
                <h3>{item}</h3>
                <p>Built to answer one question: which community drives revenue?</p>
              </div>
            ))}
          </div>
        </section>

        {/* Audience */}
        <section className="section">
          <div className="section-header">
            <div className="eyebrow">Who it’s for</div>
            <h2>Purpose-built for lean teams who grow in public.</h2>
          </div>
          <div className="grid grid-3">
            {audiences.map((item) => (
              <div className="card" key={item}>
                <h3>{item}</h3>
                <p>Track revenue from every community touchpoint without hiring a data team.</p>
              </div>
            ))}
          </div>
          <div className="microcopy" style={{ marginTop: 14 }}>Not for enterprises or ad agencies—built for founders.</div>
        </section>

        {/* Beta signup */}
        <section className="section split" id="beta">
          <div>
            <div className="section-header">
              <div className="eyebrow">Beta</div>
              <h2>Join the beta — see which communities print revenue.</h2>
              <p className="subhead">Early access for founders. Stripe-first. No spam, just product updates and a direct line for feedback.</p>
            </div>
            <div className="input-row">
              <input type="email" placeholder="founder@yourproduct.com" />
              <button className="btn btn-primary">Join the beta</button>
            </div>
            <div className="microcopy">Early access · No spam · Founder-friendly.</div>
          </div>
          <div className="card">
            <h3>Fast setup</h3>
            <p>
              Connect Stripe, drop a smart link, and watch MRR attribute to the communities that move the needle. Stop guessing,
              invest where revenue grows.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div>RevenueSignal · Revenue-first attribution for community-led SaaS.</div>
        <div className="footer-links">
          <a href="https://twitter.com" aria-label="X">X</a>
          <a href="mailto:hello@revenuesignal.com">Email</a>
          <a href="/privacy">Privacy</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
