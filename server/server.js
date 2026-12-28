
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

// Backend health check
app.get('/', (req, res) => {
  res.json({
    message: 'GitFinder Backend is running!'
  })
})

// Fetch GitHub profile and repositories
app.get('/api/github/users/:username', async (req, res) => {
  try {
    const { username } = req.params
    const page = Number(req.query.page) || 1

    if (!Number.isInteger(page) || page < 1) {
      return res.status(400).json({
        message: 'Invalid page number'
      })
    }

    if (!process.env.GITHUB_TOKEN) {
      return res.status(500).json({
        message: 'GitHub token is not configured on the server'
      })
    }

    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28'
    }

    // Fetch user profile
    const userResponse = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      { headers }
    )

    if (userResponse.status === 404) {
      return res.status(404).json({
        message: 'GitHub user not found'
      })
    }

    if (!userResponse.ok) {
      return res.status(userResponse.status).json({
        message: 'Unable to fetch GitHub profile'
      })
    }

    const user = await userResponse.json()

    // Fetch repositories page by page
    const repoResponse = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6&page=${page}`,
      { headers }
    )

    if (!repoResponse.ok) {
      return res.status(repoResponse.status).json({
        message: 'Unable to fetch repositories'
      })
    }

    const repos = await repoResponse.json()

    res.json({
      user,
      repos,
      page,
      hasMore: repos.length === 6
    })

  } catch (error) {
    console.error('GitHub API error:', error.message)

    res.status(500).json({
      message: 'Internal server error'
    })
  }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`GitFinder server running on port ${PORT}`)
})

