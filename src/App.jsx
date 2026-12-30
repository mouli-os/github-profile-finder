
import { useState, useMemo } from 'react'
import './App.css'

const API_URL = 'https://github-profile-finder-1n7g.onrender.com'

function App() {
  // Main profile states
  const [username, setUsername] = useState('')
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')

  // Pagination
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)

  // Repository filters
  const [repoSearch, setRepoSearch] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('All')
  const [sortBy, setSortBy] = useState('updated')

  // Comparison states
  const [compareUsername, setCompareUsername] = useState('')
  const [compareUser, setCompareUser] = useState(null)
  const [compareRepos, setCompareRepos] = useState([])
  const [compareLoading, setCompareLoading] = useState(false)
  const [compareError, setCompareError] = useState('')

  // Search GitHub profile
  const searchUser = async (e) => {
    e.preventDefault()

    const searchedUsername = username.trim()

    if (!searchedUsername) {
      setError('Please enter a GitHub username.')
      return
    }

    setLoading(true)
    setError('')

    setUser(null)
    setRepos([])
    setPage(1)
    setHasMore(false)

    setCompareUser(null)
    setCompareRepos([])
    setCompareError('')
    setCompareUsername('')

    setRepoSearch('')
    setSelectedLanguage('All')
    setSortBy('updated')

    try {
      const response = await fetch(
        `${API_URL}/api/github/users/${encodeURIComponent(searchedUsername)}?page=1`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch GitHub profile.')
      }

      setUser(data.user)
      setRepos(data.repos || [])
      setHasMore(data.hasMore || false)

    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to backend. Please start your server.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  // Load more repositories
  const loadMoreRepositories = async () => {
    if (!user || loadingMore || !hasMore) return

    const nextPage = page + 1

    setLoadingMore(true)

    try {
      const response = await fetch(
        `${API_URL}/api/github/users/${encodeURIComponent(user.login)}?page=${nextPage}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load repositories.')
      }

      setRepos((previousRepos) => [
        ...previousRepos,
        ...(data.repos || [])
      ])

      setPage(nextPage)
      setHasMore(data.hasMore || false)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingMore(false)
    }
  }

  // Compare another GitHub profile
  const compareProfiles = async (e) => {
    e.preventDefault()

    const searchedUsername = compareUsername.trim()

    if (!searchedUsername) {
      setCompareError('Please enter another GitHub username.')
      return
    }

    if (
      user &&
      searchedUsername.toLowerCase() === user.login.toLowerCase()
    ) {
      setCompareError('Please enter a different GitHub username.')
      return
    }

    setCompareLoading(true)
    setCompareError('')
    setCompareUser(null)
    setCompareRepos([])

    try {
      const response = await fetch(
        `${API_URL}/api/github/users/${encodeURIComponent(searchedUsername)}?page=1`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Unable to fetch comparison profile.'
        )
      }

      setCompareUser(data.user)
      setCompareRepos(data.repos || [])

    } catch (err) {
      setCompareError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to backend.'
          : err.message
      )
    } finally {
      setCompareLoading(false)
    }
  }

  // Available repository languages
  const languages = useMemo(() => {
    const uniqueLanguages = [
      ...new Set(
        repos
          .map((repo) => repo.language)
          .filter(Boolean)
      )
    ]

    return ['All', ...uniqueLanguages]
  }, [repos])

  // Search, filter and sort repositories
  const filteredRepos = useMemo(() => {
    let result = [...repos]

    if (repoSearch.trim()) {
      result = result.filter((repo) =>
        repo.name.toLowerCase().includes(repoSearch.toLowerCase())
      )
    }

    if (selectedLanguage !== 'All') {
      result = result.filter(
        (repo) => repo.language === selectedLanguage
      )
    }

    if (sortBy === 'stars') {
      result.sort(
        (a, b) => b.stargazers_count - a.stargazers_count
      )
    } else if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else {
      result.sort(
        (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
      )
    }

    return result
  }, [repos, repoSearch, selectedLanguage, sortBy])

  // Repository analytics
  const analytics = useMemo(() => {
    const totalStars = repos.reduce(
      (total, repo) => total + repo.stargazers_count,
      0
    )

    const totalForks = repos.reduce(
      (total, repo) => total + repo.forks_count,
      0
    )

    const topRepository = [...repos].sort(
      (a, b) => b.stargazers_count - a.stargazers_count
    )[0]

    const languageCounts = {}

    repos.forEach((repo) => {
      if (repo.language) {
        languageCounts[repo.language] =
          (languageCounts[repo.language] || 0) + 1
      }
    })

    const languageStats = Object.entries(languageCounts)
      .map(([language, count]) => ({
        language,
        count,
        percentage: Math.round((count / repos.length) * 100)
      }))
      .sort((a, b) => b.count - a.count)

    return {
      totalStars,
      totalForks,
      topRepository,
      languageStats
    }
  }, [repos])

  // Comparison analytics
  const comparisonAnalytics = useMemo(() => {
    const firstStars = repos.reduce(
      (total, repo) => total + repo.stargazers_count,
      0
    )

    const secondStars = compareRepos.reduce(
      (total, repo) => total + repo.stargazers_count,
      0
    )

    const firstForks = repos.reduce(
      (total, repo) => total + repo.forks_count,
      0
    )

    const secondForks = compareRepos.reduce(
      (total, repo) => total + repo.forks_count,
      0
    )

    const firstTopRepo = [...repos].sort(
      (a, b) => b.stargazers_count - a.stargazers_count
    )[0]

    const secondTopRepo = [...compareRepos].sort(
      (a, b) => b.stargazers_count - a.stargazers_count
    )[0]

    return {
      firstStars,
      secondStars,
      firstForks,
      secondForks,
      firstTopRepo,
      secondTopRepo
    }
  }, [repos, compareRepos])

  return (
    <div className="app">

      {/* Header */}
      <header>
        <h1>GitFinder</h1>
        <p>Explore GitHub profiles and repositories</p>
      </header>

      <main className="container">

        {/* Profile Search */}
        <form className="search-form" onSubmit={searchUser}>
          <input
            type="text"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {error && (
          <p className="error-message">{error}</p>
        )}

        {loading && (
          <p className="loading-message">
            Fetching GitHub profile...
          </p>
        )}

        {user && (
          <section className="profile-section">

            {/* Profile Card */}
            <div className="profile-card">

              <img
                src={user.avatar_url}
                alt={user.login}
                className="profile-avatar"
              />

              <h2>{user.name || user.login}</h2>

              <p className="username">
                @{user.login}
              </p>

              <p className="bio">
                {user.bio || 'No bio available.'}
              </p>

              {user.location && (
                <p className="location">
                  Location: {user.location}
                </p>
              )}

              <div className="profile-stats">

                <div className="stat">
                  <strong>{user.public_repos.toLocaleString()}</strong>
                  Repositories
                </div>

                <div className="stat">
                  <strong>{user.followers.toLocaleString()}</strong>
                  Followers
                </div>

                <div className="stat">
                  <strong>{user.following.toLocaleString()}</strong>
                  Following
                </div>

              </div>

              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="profile-link"
              >
                View GitHub Profile
              </a>

            </div>

            {/* GitHub Profile Comparison */}
            {/* This section is outside the profile card */}
            <section className="comparison-section">

              <h2>Compare GitHub Profiles</h2>

              <p className="comparison-subtitle">
                Compare another developer with @{user.login}
              </p>

              <form
                className="compare-form"
                onSubmit={compareProfiles}
              >
                <input
                  type="text"
                  placeholder="Enter another GitHub username..."
                  value={compareUsername}
                  onChange={(e) => setCompareUsername(e.target.value)}
                />

                <button
                  type="submit"
                  disabled={compareLoading}
                >
                  {compareLoading ? 'Comparing...' : 'Compare'}
                </button>
              </form>

              {compareError && (
                <p className="error-message">
                  {compareError}
                </p>
              )}

              {compareLoading && (
                <p className="loading-message">
                  Fetching comparison profile...
                </p>
              )}

              {compareUser && (
                <>
                  <div className="comparison-grid">

                    {/* First Profile */}
                    <div className="comparison-card">

                      <img
                        src={user.avatar_url}
                        alt={user.login}
                        className="comparison-avatar"
                      />

                      <h3>{user.name || user.login}</h3>

                      <p className="username">
                        @{user.login}
                      </p>

                      <div className="comparison-stat">
                        <span>Public Repositories</span>
                        <strong>{user.public_repos.toLocaleString()}</strong>
                      </div>

                      <div className="comparison-stat">
                        <span>Followers</span>
                        <strong>{user.followers.toLocaleString()}</strong>
                      </div>

                      <div className="comparison-stat">
                        <span>Following</span>
                        <strong>{user.following.toLocaleString()}</strong>
                      </div>

                      <a
                        href={user.html_url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Profile
                      </a>

                    </div>

                    {/* Second Profile */}
                    <div className="comparison-card">

                      <img
                        src={compareUser.avatar_url}
                        alt={compareUser.login}
                        className="comparison-avatar"
                      />

                      <h3>{compareUser.name || compareUser.login}</h3>

                      <p className="username">
                        @{compareUser.login}
                      </p>

                      <div className="comparison-stat">
                        <span>Public Repositories</span>
                        <strong>{compareUser.public_repos.toLocaleString()}</strong>
                      </div>

                      <div className="comparison-stat">
                        <span>Followers</span>
                        <strong>{compareUser.followers.toLocaleString()}</strong>
                      </div>

                      <div className="comparison-stat">
                        <span>Following</span>
                        <strong>{compareUser.following.toLocaleString()}</strong>
                      </div>

                      <a
                        href={compareUser.html_url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Profile
                      </a>

                    </div>

                  </div>

                  {/* Repository Comparison */}
                  <div className="comparison-repositories">

                    <h3>Repository Comparison</h3>

                    <div className="comparison-stat">
                      <span>Stars on loaded repositories</span>
                      <strong>
                        {comparisonAnalytics.firstStars.toLocaleString()}
                        {' vs '}
                        {comparisonAnalytics.secondStars.toLocaleString()}
                      </strong>
                    </div>

                    <div className="comparison-stat">
                      <span>Forks on loaded repositories</span>
                      <strong>
                        {comparisonAnalytics.firstForks.toLocaleString()}
                        {' vs '}
                        {comparisonAnalytics.secondForks.toLocaleString()}
                      </strong>
                    </div>

                    <div className="comparison-stat">
                      <span>Most-starred loaded repository</span>
                      <strong>
                        {comparisonAnalytics.firstTopRepo
                          ? comparisonAnalytics.firstTopRepo.name
                          : 'Not available'}
                        {' vs '}
                        {comparisonAnalytics.secondTopRepo
                          ? comparisonAnalytics.secondTopRepo.name
                          : 'Not available'}
                      </strong>
                    </div>

                    <p className="comparison-note">
                      Repository stars and forks are calculated from
                      the repositories currently loaded for each profile.
                    </p>

                  </div>
                </>
              )}

            </section>

            {/* Repository Analytics */}
            <section className="analytics-section">

              <h2>Repository Analytics</h2>

              <p className="analytics-subtitle">
                Insights based on repositories loaded so far.
              </p>

              <div className="analytics-grid">

                <div className="analytics-card">
                  <span className="analytics-icon">📁</span>
                  <h3>{repos.length}</h3>
                  <p>Loaded Repositories</p>
                </div>

                <div className="analytics-card">
                  <span className="analytics-icon">⭐</span>
                  <h3>{analytics.totalStars.toLocaleString()}</h3>
                  <p>Total Stars</p>
                </div>

                <div className="analytics-card">
                  <span className="analytics-icon">🍴</span>
                  <h3>{analytics.totalForks.toLocaleString()}</h3>
                  <p>Total Forks</p>
                </div>

              </div>

              {analytics.topRepository && (
                <div className="top-repository">

                  <h3>Most Starred Loaded Repository</h3>

                  <a
                    href={analytics.topRepository.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {analytics.topRepository.name}
                  </a>

                  <p>
                    ⭐ {analytics.topRepository.stargazers_count.toLocaleString()} stars
                  </p>

                </div>
              )}

              <div className="language-analytics">

                <h3>Programming Language Distribution</h3>

                {analytics.languageStats.length === 0 ? (
                  <p>No language information available yet.</p>
                ) : (
                  analytics.languageStats.map((item) => (

                    <div className="language-item" key={item.language}>

                      <div className="language-info">
                        <span>{item.language}</span>
                        <span>
                          {item.count} repositories ({item.percentage}%)
                        </span>
                      </div>

                      <div className="language-bar">
                        <div
                          className="language-progress"
                          style={{
                            width: `${item.percentage}%`
                          }}
                        />
                      </div>

                    </div>

                  ))
                )}

              </div>

            </section>

            {/* Repository Section */}
            <section className="repositories-section">

              <h2>Latest Repositories</h2>

              {/* Repository Filters */}
              <div className="repo-controls">

                <input
                  type="text"
                  className="repo-search"
                  placeholder="Search repositories by name..."
                  value={repoSearch}
                  onChange={(e) => setRepoSearch(e.target.value)}
                />

                <select
                  className="repo-select"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                >
                  {languages.map((language) => (
                    <option key={language} value={language}>
                      {language === 'All'
                        ? 'All Languages'
                        : language}
                    </option>
                  ))}
                </select>

                <select
                  className="repo-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="updated">Recently Updated</option>
                  <option value="stars">Most Stars</option>
                  <option value="name">Alphabetical</option>
                </select>

              </div>

              <p className="repo-count">
                Showing {filteredRepos.length} of {repos.length} loaded repositories
              </p>

              {filteredRepos.length === 0 ? (

                <p className="no-repos">
                  No matching repositories found.
                </p>

              ) : (

                <div className="repo-grid">

                  {filteredRepos.map((repo) => (

                    <div className="repo-card" key={repo.id}>

                      <h3>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {repo.name}
                        </a>
                      </h3>

                      <p>
                        {repo.description || 'No description available.'}
                      </p>

                      <div className="repo-details">

                        <span>
                          Language: {repo.language || 'Not specified'}
                        </span>

                        <span>
                          Stars: {repo.stargazers_count.toLocaleString()}
                        </span>

                        <span>
                          Forks: {repo.forks_count.toLocaleString()}
                        </span>

                      </div>

                    </div>

                  ))}

                </div>

              )}

              {/* Load More */}
              {hasMore && (
                <div className="load-more-container">

                  <button
                    className="load-more-btn"
                    onClick={loadMoreRepositories}
                    disabled={loadingMore}
                  >
                    {loadingMore
                      ? 'Loading...'
                      : 'Load More Repositories'}
                  </button>

                </div>
              )}

              {!hasMore && repos.length > 0 && (
                <p className="end-message">
                  You have reached the end of the repositories.
                </p>
              )}

            </section>

          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="footer">
        <p>GitFinder | Built with React and GitHub API</p>
      </footer>

    </div>
  )
}

export default App
