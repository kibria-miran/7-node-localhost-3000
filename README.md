# Node.js Mastery Platform

Interactive web application for learning Node.js from zero to production-ready in 24 hours through questions, challenges, and live concepts.

## Features

- 10 comprehensive modules covering all Node.js fundamentals
- Terminal/hacker aesthetic with CRT scanline effects
- Progress tracking with local storage
- 60+ questions with detailed explanations
- Keyboard shortcuts (A/B/C/D for answers)
- Responsive design

## Tech Stack

- **Backend**: Express.js, Node.js
- **Frontend**: Vanilla JavaScript, HTML, CSS
- **Storage**: JSON files (no database required)
- **Port**: 3000 (configurable via .env)

## Installation

```bash
npm install
```

## Running the App

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Then open your browser to: **http://localhost:3000**

## Project Structure

```
nodejs-mastery/
├── package.json
├── server.js              # Express backend
├── .env                   # Environment variables
├── public/
│   ├── index.html         # Single-page app
│   ├── style.css          # Terminal aesthetic
│   └── app.js             # Frontend JavaScript
├── data/
│   ├── curriculum.json    # All questions & modules
│   └── progress.json      # User progress (auto-generated)
└── README.md
```

## Modules

1. What is Node.js? (Hour 1)
2. Node.js Modules & require/import (Hour 2-3)
3. npm & package.json (Hour 3-4)
4. The Event Loop & Async Fundamentals (Hour 4-6)
5. Callbacks, Promises & Async/Await (Hour 6-8)
6. File System (fs module) (Hour 8-10)
7. HTTP Module & Building a Server (Hour 10-13)
8. Express.js (Hour 13-17)
9. Environment Variables & Security Basics (Hour 17-19)
10. Streams, Events & Production Patterns (Hour 19-24)

## Usage

1. Click "INITIALIZE TRAINING"
2. Select a module from the sidebar
3. Answer questions using mouse clicks or keyboard (A/B/C/D)
4. Review explanations after each answer
5. Complete all modules to master Node.js!

## Keyboard Shortcuts

- **A, B, C, D**: Select answer options
- **Enter/Space**: Proceed to next question

## License

MIT
