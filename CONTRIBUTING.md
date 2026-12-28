# Contributing to GitFinder

Thank you for your interest in contributing to GitFinder!

Contributions, suggestions, bug reports, and feature improvements are welcome. This guide explains how to contribute to the project.

## Getting Started

1. Fork the GitFinder repository.
2. Clone your fork:

   ```bash
   git clone https://github.com/YOUR-USERNAME/github-profile-finder.git
   ```

3. Navigate to the project:

   ```bash
   cd github-profile-finder
   ```

4. Install frontend dependencies:

   ```bash
   npm install
   ```

5. Install backend dependencies:

   ```bash
   cd server
   npm install
   ```

6. Configure your environment variables using `.env.example`. Never commit your actual `.env` file or GitHub token.

## Create a Branch

Create a separate branch for your contribution:

```bash
git checkout -b feature/your-feature-name
```

For bug fixes:

```bash
git checkout -b fix/issue-description
```

## Making Changes

- Write clean, readable, and maintainable code.
- Follow the existing project structure and coding style.
- Avoid unnecessary changes to unrelated files.
- Test your changes before submitting a pull request.
- Do not commit API tokens, passwords, or other sensitive information.

## Commit Guidelines

Use clear and meaningful commit messages.

Examples:

```text
feat: add repository language statistics
fix: resolve profile search error
docs: update installation instructions
style: improve responsive layout
```

## Submit a Pull Request

1. Push your branch to your fork:

   ```bash
   git push origin feature/your-feature-name
   ```

2. Open your fork on GitHub.
3. Click **Compare & pull request**.
4. Provide a clear title and description.
5. Explain what you changed and how you tested it.
6. Submit your pull request.

## Reporting Bugs

If you find a bug, please open an issue and include:

- A clear description of the problem.
- Steps to reproduce it.
- Expected behavior.
- Actual behavior.
- Screenshots or error messages, if available.

## Suggesting Features

Feature suggestions are welcome! Please open an issue describing:

- The problem your feature would solve.
- Your proposed solution.
- How it would improve GitFinder.

## Code of Conduct

Be respectful, constructive, and welcoming to all contributors. Help maintain a friendly and inclusive open-source environment.

Thank you for helping make GitFinder better!

**Project:** [GitFinder](https://github.com/mouli-os/github-profile-finder)

**Maintainer:** [mouli-os](https://github.com/mouli-os)