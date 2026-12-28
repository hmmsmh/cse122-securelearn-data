# Contributing to SecureLearn

Thank you for your interest in contributing to **SecureLearn** (CSE122, BTL-24, 67ANM01 - ĐáTan).

## Code of Conduct
Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) in all interactions.

## How to Contribute
1. **Report bugs or request features**: Open an issue using our Bug report or Feature request template in the Issues tab.
2. **Set up locally**:
   - Install Node.js 20+ and Git.
   - Clone this repository and run `cd cse122-securelearn-data`.
   - Switch to `dev` branch for active development: `git switch dev`.
   - Install dependencies and start: `npm install && npm start`.
   - Open `http://localhost:3000`.
3. **Make changes**:
   - Create a branch from `dev` for your changes.
   - Follow existing HTML/CSS/JS structure (`pages/`, `css/`, `js/`, `db.json`).
   - SecureLearn is an educational simulation: do not include real passwords or real attack payloads.
4. **Submit a Pull Request**:
   - Describe your changes clearly and reference any related issue.
   - Verify affected pages render properly (including `?state=loading`, `?state=empty`, `?state=error` where applicable).
