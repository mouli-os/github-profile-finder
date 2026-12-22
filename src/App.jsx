
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>GitFinder</h2>
        <span>Explore GitHub Developers</span>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <p className="tagline">
            YOUR DEVELOPER JOURNEY STARTS HERE
          </p>

          <h1>
            Discover GitHub
            <span> Developers</span>
          </h1>

          <p className="description">
            Explore developer profiles, repositories,
            followers and open-source contributions.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Enter GitHub username..."
            />
            <button>Search</button>
          </div>

          <p className="hint">
            Try searching for a GitHub username
          </p>
        </div>
      </main>

      <footer>
        Built with React | GitHub Profile Finder
      </footer>
    </div>
  )
}

export default App
