# GitFinder

GitFinder is a web application built with React and Node.js that allows users to search GitHub profiles, explore public repositories, analyze repository statistics, and compare GitHub users through a clean and responsive interface.

The application uses the GitHub REST API to retrieve profile and repository information.

## Features

### GitHub Profile Search
- Search GitHub users by username.
- View profile avatar, name, username, and bio.
- Display location, followers, and following.
- View public repository count.
- Visit the original GitHub profile.

### Repository Explorer
- Explore public repositories of a GitHub user.
- View repository descriptions and programming languages.
- Check repository stars and forks.
- Search repositories by name.
- Filter repositories by programming language.
- Sort repositories by recently updated, stars, or alphabetical order.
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
- Loading and error handling.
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
│
├── public/
│
├── screenshots/
│   ├── profile-search.png
│   ├── repositories.png
│   ├── analytics.png
│   └── comparison.png
│
├── server/
│   ├── .env.example
│   ├── .gitignore
│   ├── package-lock.json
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
├── README.md
└── CONTRIBUTING.md
```

## Getting Started

Follow these instructions to run GitFinder locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mouli-os/github-profile-finder.git
```

Navigate to the project directory:

```bash
cd github-profile-finder
```

### 2. Install Frontend Dependencies

From the root project directory, run:

```bash
npm install
```

### 3. Install Backend Dependencies

Navigate to the server folder:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Inside the `server` folder, create your local `.env` file from the example:

```powershell
Copy-Item .env.example .env
```

Open the `.env` file and add your own GitHub Personal Access Token:

```env
PORT=5000
GITHUB_TOKEN=your_github_personal_access_token
```

Never upload your actual `.env` file or share your GitHub token publicly.

### 5. Start the Backend Server

From the `server` directory, run:

```bash
npm run dev
```

The backend server will run at:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open a second terminal and navigate to the root project directory:

```bash
cd github-profile-finder
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## API Integration

GitFinder uses the GitHub REST API to retrieve public user and repository information.

The backend provides an API endpoint:

```http
GET /api/github/users/:username?page=1
```

The endpoint retrieves:
- GitHub user profile information.
- Repository information.
- Paginated repository results.

The backend communicates with the GitHub API and sends the required data to the frontend.

## Security

- GitHub tokens are stored in environment variables.
- The `.env` file is excluded from Git tracking.
- The repository includes `.env.example` with placeholder configuration.
- Never commit API tokens, passwords, or other private credentials.

## Future Improvements

Potential improvements include:

- Dark and light theme support.
- Advanced repository filtering.
- More detailed profile analytics.
- Improved accessibility.
- Automated testing.
- Additional comparison features.

## Contributing

Contributions are welcome!

If you would like to contribute:

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Test your changes.
5. Submit a pull request.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting contributions.

You can also open an issue to report bugs or suggest new features.

## Author

**Mouli Saxena**

- GitHub: [@mouli-os](https://github.com/mouli-os)
- Project Repository: [GitFinder](https://github.com/mouli-os/github-profile-finder)

---

If you find this project useful, consider giving the repository a star.

**Built with React, Node.js, and the GitHub REST API.**
