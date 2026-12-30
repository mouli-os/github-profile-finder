# GitFinder

**Explore GitHub profiles, repositories, repository analytics, and compare GitHub developers.**

GitFinder is a full-stack web application built with React and Node.js that allows users to search GitHub profiles, explore public repositories, analyze repository statistics, and compare GitHub users through a clean and responsive interface.

The application uses the GitHub REST API to retrieve profile and repository information.

## Live Demo

**[Open GitFinder](https://github-profile-finder-1-mpoy.onrender.com)**

Frontend: https://github-profile-finder-1-mpoy.onrender.com

Backend: https://github-profile-finder-1n7g.onrender.com

## Features

### GitHub Profile Search
- Search GitHub users by username.
- View profile avatar, name, username, and bio.
- Display location, followers, and following.
- View public repository count.
- Visit the original GitHub profile.

### Repository Explorer
- Explore public repositories.
- View repository descriptions and programming languages.
- Check repository stars and forks.
- Search repositories by name.
- Filter repositories by programming language.
- Sort by recently updated, stars, or alphabetical order.
- Load additional repositories using pagination.

### Repository Analytics
- View the number of loaded repositories.
- Analyze total stars and forks.
- Identify the most-starred repository.
- Visualize programming language distribution.

### Profile Comparison
- Search and compare two GitHub profiles.
- Compare followers, following, and public repositories.
- Compare repository statistics, stars, and forks.

### Additional Features
- Responsive user interface.
- Loading skeletons and error handling.
- Backend API integration.
- Secure environment variable configuration.

## Screenshots

### Profile Search
![GitFinder Profile Search](screenshots/profile-search.png)

### Repository Explorer
![GitFinder Repositories](screenshots/repositories.png)

### Repository Analytics
![GitFinder Analytics](screenshots/analytics.png)

### Profile Comparison
![GitFinder Comparison](screenshots/comparison.png)

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS3

**Backend**
- Node.js
- Express.js
- GitHub REST API

**Tools**
- Git and GitHub
- VS Code
- npm

## Project Structure

```text
github-profile-finder/
├── public/
├── screenshots/
├── server/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── CONTRIBUTING.md
├── README.md
├── package.json
└── vite.config.js
```

## Getting Started

Follow these instructions to run GitFinder locally.

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mouli-os/github-profile-finder.git
cd github-profile-finder
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a local `.env` file inside the `server` folder:

```powershell
Copy-Item .env.example .env
```

Add your own GitHub Personal Access Token:

```env
PORT=5000
GITHUB_TOKEN=your_github_personal_access_token
```

Never upload your actual `.env` file or share your GitHub token publicly.

### 5. Start the Backend Server

From the server directory:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 6. Start the Frontend

Open a second terminal and navigate to the project root:

```bash
cd github-profile-finder
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Integration

GitFinder uses the GitHub REST API to retrieve public user and repository information.

Backend endpoint:

```http
GET /api/github/users/:username?page=1
```

The endpoint retrieves:
- GitHub user profile information.
- Repository information.
- Paginated repository results.

## Security

- GitHub tokens are stored in environment variables.
- The `.env` file is excluded from Git tracking.
- The repository includes `.env.example` with placeholder configuration.
- Never commit API tokens, passwords, or other private credentials.

## Future Improvements

- Dark and light theme support.
- Advanced repository filtering.
- More detailed profile analytics.
- Improved accessibility.
- Automated testing.
- Additional comparison features.

## Contributing

Contributions are welcome!

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Test your changes.
5. Submit a pull request.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting contributions.

You can also open an issue to report bugs or suggest improvements.

## Author

**Mouli Saxena**

- GitHub: [@mouli-os](https://github.com/mouli-os)
- Project: [GitFinder](https://github.com/mouli-os/github-profile-finder)

If you find this project useful, consider giving the repository a star.

---

Built with React, Node.js, and the GitHub REST API.
