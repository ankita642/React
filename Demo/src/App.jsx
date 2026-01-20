import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Webfolio X</h2>

        <ul className="nav-links">
          <li>About</li>
          <li>Portfolio</li>
          <li>Contact</li>
          <li>Pages ▾</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>
          Webfolio X Webflow Template <br /> and UI Kit
        </h1>

        <p>
          Presenting Webfolio X, our ultimate multi-purpose portfolio
          Webflow Template & UI Kit.
        </p>

        <div className="buttons">
          <button className="btn primary">Get template →</button>
          <button className="btn secondary">Browse pages →</button>
        </div>
      </section>
    </div>
  );
}

export default App;