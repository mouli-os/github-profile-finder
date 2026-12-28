# GitFinder

GitFinder is a GitHub Profile Explorer built using React, Node.js, and Express. It allows users to explore GitHub profiles, analyze repositories, and compare developers through an interactive interface.

## Features

- **GitHub Profile Search:** Search for GitHub users by username.
- **Profile Overview:** View profile pictures, names, bios, followers, following, and public repository counts.
- **Repository Explorer:** Browse public repositories with descriptions, programming languages, stars, and forks.
- **Repository Pagination:** Load repositories six at a time.
- **Repository Search and Filter:** Search repositories by name and filter by programming language.
- **Repository Sorting:** Sort repositories by recently updated, stars, or alphabetical order.
- **Repository Analytics:** View loaded repository counts, total stars, total forks, and programming language distribution.
- **Profile Comparison:** Compare two GitHub developers using profile statistics and repository information.
- **Responsive Interface:** Use GitFinder on desktop and mobile devices.

## Screenshots

### 1. GitHub Profile Search

![GitHub Profile Search](screenshots/profile-search.png)

### 2. Repository Explorer

![Repository Explorer](screenshots/repositories.png)

### 3. Repository Analytics

![Repository Analytics](screenshots/analytics.png)

### 4. GitHub Profile Comparison

![GitHub Profile Comparison](screenshots/comparison.png)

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
├── public/
├── screenshots/
│   ├── profile-search.png
│   ├── repositories.png
│   ├── analytics.png
│   └── comparison.png
│
├── server/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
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

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Configure the backend

Open a new terminal and navigate to the server folder:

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

**Important:** Never share your token or commit your `.env` file to GitHub.

### 5. Start the backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Start the frontend

Open another terminal in the project root:

```bash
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

- GitHub contribution activity visualization.
- Advanced repository analytics.
- Better comparison charts.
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

Please make sure your changes are useful, tested, and well documented.

## Author

**Mouli Saxena**

GitHub: https://github.com/mouli-os

---

Built with React, Node.js, Express, and the GitHub REST API.
