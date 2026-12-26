# GitFinder

GitFinder is a GitHub Profile Explorer built using React, Node.js and Express. It allows users to explore GitHub profiles, analyze repositories, and compare developers through a simple and interactive interface.

## Features

- **GitHub Profile Search:** Search for GitHub users by username.
- **Profile Overview:** View profile pictures, names, bios, followers, following and public repository counts.
- **Repository Explorer:** Browse public repositories with descriptions, languages, stars and forks.
- **Repository Pagination:** Load repositories six at a time.
- **Search and Filter:** Search repositories by name and filter them by programming language.
- **Sorting:** Sort repositories by recently updated, stars or alphabetical order.
- **Repository Analytics:** View loaded repository counts, total stars, total forks and programming language distribution.
- **Profile Comparison:** Compare two GitHub developers using their profile statistics and repository information.
- **Responsive Interface:** Explore GitHub profiles on desktop and mobile devices.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- GitHub REST API

## Project Structure

```text
github-profile-finder/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── components/
│   └── package.json
│
├── server/
│   ├── server.js
│   ├── .env
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these steps to run GitFinder locally.

### 1. Clone the repository

```bash
git clone https://github.com/mouli-os/github-profile-finder.git
```

### 2. Navigate to the project

```bash
cd github-profile-finder
```

### 3. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
GITHUB_TOKEN=your_github_personal_access_token
```

Replace the placeholder with your own GitHub Personal Access Token.

Do not share your token or commit your `.env` file.

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 4. Set up the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## GitHub API

GitFinder uses the GitHub REST API to retrieve public profile and repository information.

An authenticated GitHub token is configured on the backend to increase the available API rate limit.

## Future Improvements

- Advanced repository analytics.
- GitHub contribution activity visualization.
- Better comparison charts.
- Improved error handling and loading states.
- Deployment and production configuration.
- Additional developer insights.

## Contributing

Contributions are welcome!

If you would like to improve GitFinder:

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Test your changes locally.
5. Submit a pull request with a clear description.

Please make sure your changes are useful, tested and well documented.

## Author

**Mouli Saxena**

GitHub: https://github.com/mouli-os

---

Built with React, Node.js and the GitHub REST API.
