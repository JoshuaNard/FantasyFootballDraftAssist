import '../App.css'

function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Fantasy Football Draft Assist</p>
          <h1>Turn draft night chaos into confident decisions.</h1>
          <p className="intro">
            This app will help you track player values, compare draft options,
            and stay one step ahead as the board moves.
          </p>
          <div className="actions">
            <a href="#features" className="primary-btn">
              Explore features
            </a>
            <a href="#about" className="secondary-btn">
              Learn more
            </a>
          </div>
        </div>

        <div id="features" className="info-grid">
          <article>
            <h2>Draft-ready insights</h2>
            <p>Stay focused on the next pick with a clear view of priorities.</p>
          </article>
          <article>
            <h2>Fast comparisons</h2>
            <p>Compare players quickly and keep your strategy aligned late in drafts.</p>
          </article>
          <article>
            <h2>Built for growth</h2>
            <p>The interface is ready to expand into a full fantasy football command center.</p>
          </article>
        </div>

        <div id="about" className="footer-card">
          <h3>What this version includes</h3>
          <p>
            A clean foundation for your draft assistant with a polished experience,
            strong layout, and room to add advanced tools later.
          </p>
        </div>
      </section>
    </main>
  )
}

export default Home
