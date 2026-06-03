# Node.js Mastery Platform — Claude Code Blueprint

> **Purpose**: A terminal-aesthetic, interactive web app that teaches Node.js from zero to production-ready in 24 hours through questions, challenges, and live code execution concepts.
> **For Claude Code CLI**: This document is the single source of truth. Use it to create, maintain, upgrade, and improve the platform.

---

## 📁 Project Structure

```
nodejs-mastery/
├── package.json
├── server.js                  # Express backend (Node.js concepts are DEMONSTRATED here too)
├── .env.example
├── public/
│   ├── index.html             # Single-page app shell
│   ├── style.css              # Terminal/hacker aesthetic
│   └── app.js                 # Frontend JS (vanilla, no framework)
├── data/
│   └── curriculum.json        # All questions, explanations, code examples
├── routes/
│   ├── progress.js            # Save/load user progress
│   └── evaluate.js            # Answer evaluation logic
└── README.md
```

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Runtime   | Node.js (v18+)                    |
| Backend   | Express.js                        |
| Frontend  | Vanilla HTML/CSS/JS (no framework)|
| Storage   | JSON file (no DB needed)          |
| Styling   | CSS Variables, terminal aesthetic |
| Port      | 3000                              |

---

## 🎨 Design Aesthetic

**Theme**: Hacker terminal — dark background (`#0a0a0a`), phosphor green text (`#00ff41`), monospace fonts everywhere (`JetBrains Mono` or `Fira Code` via Google Fonts), scanline CRT overlay effect, blinking cursor animations.

**Feel**: Like you're learning inside a real terminal. Questions appear with a typewriter effect. Code blocks use a retro syntax style. Progress bar looks like a loading bar from a 90s CLI tool.

**Key UI elements**:
- Animated typewriter for question text
- Multiple choice rendered as `[A]`, `[B]`, `[C]`, `[D]` key-pressable options
- Code snippet viewer with line numbers (styled like `vim`)
- XP / progress bar styled as `[=====>    ] 47%`
- Module completion animations (ASCII art flash)
- Persistent sidebar showing all 10 modules with unlock status

---

## 📚 Curriculum — 10 Modules, 24-Hour Plan

Each module has:
1. **Concept intro** (shown before questions, short paragraph)
2. **5–8 questions** (mix of MCQ, true/false, fill-in-blank shown as MCQ)
3. **1 code reading challenge** (read code, pick what it outputs)
4. **1 "what's wrong" challenge** (buggy code, pick the fix)
5. **Key takeaway summary** (shown after module complete)

---

### MODULE 1 — What is Node.js? (Hour 1)
**Concept**: Node.js is a JavaScript runtime built on Chrome's V8 engine. It runs JS outside the browser, on the server. It uses an event-driven, non-blocking I/O model.

**Questions**:
1. What JavaScript engine does Node.js use?
   - A) SpiderMonkey  
   - B) V8 ✅  
   - C) Chakra  
   - D) Hermes  
   *Explanation*: V8 is Google's open-source JS engine, also used in Chrome. Node.js embeds V8 to run JS on the server.

2. Node.js is primarily used for:
   - A) Mobile apps  
   - B) Game development  
   - C) Server-side / backend development ✅  
   - D) Styling web pages  

3. Node.js is single-threaded. True or False?
   - A) True ✅  
   - B) False  
   *Explanation*: Node.js runs JS in a single thread but uses the libuv library to handle async operations (file I/O, network) in the background via the event loop.

4. Which of these CAN'T you do in Node.js that you can in a browser?
   - A) Read files from the filesystem *(Node can do this)*  
   - B) Make HTTP requests *(Node can do this)*  
   - C) Access the `document` object ✅  
   - D) Run JavaScript  
   *Explanation*: `document`, `window`, `localStorage` are browser APIs. Node has no DOM.

5. What command checks your Node.js version?
   - A) `node -version`  
   - B) `node --v`  
   - C) `node --version` ✅  
   - D) `nodejs -v`  

6. **Code Reading**: What does this print?
   ```js
   console.log("Hello from Node!");
   console.log(typeof window);
   ```
   - A) `Hello from Node!` then `object`  
   - B) `Hello from Node!` then `undefined` ✅  
   - C) Error  
   - D) `Hello from Node!` then `function`  

---

### MODULE 2 — Node.js Modules & require/import (Hour 2–3)
**Concept**: Node.js uses a module system to split code into reusable files. CommonJS (`require`) is the default. ES Modules (`import/export`) work with `"type": "module"` in package.json.

**Questions**:
1. What function loads a module in CommonJS?
   - A) `import()`  
   - B) `load()`  
   - C) `require()` ✅  
   - D) `fetch()`  

2. What does `module.exports` do?
   - A) Imports another file  
   - B) Defines what a module exposes to other files ✅  
   - C) Deletes a module  
   - D) Logs module info  

3. What are Node's built-in core modules called?
   - A) npm modules  
   - B) external modules  
   - C) core modules ✅  
   - D) global modules  
   *Explanation*: `fs`, `path`, `http`, `os`, `events` are core modules — no install needed.

4. To use the `path` module, you write:
   - A) `import path`  
   - B) `const path = require('path')` ✅  
   - C) `use path;`  
   - D) `include path`  

5. **Code Reading**: What does this output?
   ```js
   // math.js
   const add = (a, b) => a + b;
   module.exports = { add };
   
   // index.js
   const { add } = require('./math');
   console.log(add(3, 4));
   ```
   - A) `undefined`  
   - B) `34`  
   - C) `7` ✅  
   - D) Error  

6. **What's Wrong?**
   ```js
   const fs = require('filesystem');
   ```
   - A) Nothing is wrong  
   - B) Should be `require('fs')` ✅  
   - C) Should be `import fs`  
   - D) `fs` doesn't exist in Node  

7. The `__dirname` variable in Node gives you:
   - A) The current user's home directory  
   - B) The absolute path of the current file's directory ✅  
   - C) The root of the OS  
   - D) The npm package name  

---

### MODULE 3 — npm & package.json (Hour 3–4)
**Concept**: npm (Node Package Manager) manages third-party packages. `package.json` is the project manifest — it defines name, version, scripts, and dependencies.

**Questions**:
1. What command initializes a new Node project?
   - A) `node init`  
   - B) `npm start`  
   - C) `npm init -y` ✅  
   - D) `npm create`  

2. Where are npm packages installed locally?
   - A) `/usr/local/lib`  
   - B) `node_modules/` folder ✅  
   - C) `packages/`  
   - D) `lib/`  

3. What's the difference between `dependencies` and `devDependencies`?
   - A) No difference  
   - B) `devDependencies` are only used in development, not production ✅  
   - C) `dependencies` are optional  
   - D) `devDependencies` run faster  

4. Which command installs a package as a devDependency?
   - A) `npm install nodemon`  
   - B) `npm install --save nodemon`  
   - C) `npm install --save-dev nodemon` ✅  
   - D) `npm dev install nodemon`  

5. What does `package-lock.json` do?
   - A) Prevents new packages from being installed  
   - B) Locks exact versions of all installed dependencies ✅  
   - C) Locks the Node.js version  
   - D) Encrypts your packages  

6. The `scripts` section in `package.json` lets you:
   - A) Write JavaScript inside JSON  
   - B) Define shortcuts for terminal commands (e.g., `npm start`) ✅  
   - C) Install packages automatically  
   - D) Set environment variables  

7. **What's Wrong?**
   ```json
   {
     "name": "my-app",
     "version": 1.0,
     "main": "index.js"
   }
   ```
   - A) `"main"` should be `"entry"`  
   - B) `version` must be a string like `"1.0.0"` ✅  
   - C) Missing `"scripts"`  
   - D) Nothing is wrong  

---

### MODULE 4 — The Event Loop & Async Fundamentals (Hour 4–6)
**Concept**: The event loop is Node's superpower. JS is single-threaded, but Node offloads I/O to libuv. The event loop picks up callbacks when those operations finish. This is why Node is fast without multithreading.

**Questions**:
1. What is the event loop responsible for?
   - A) Running multiple threads  
   - B) Managing asynchronous callbacks and non-blocking I/O ✅  
   - C) Garbage collection  
   - D) Compiling JavaScript  

2. What does "non-blocking I/O" mean?
   - A) Files cannot be read  
   - B) The program waits for each operation to finish  
   - C) Operations run in the background; code doesn't pause ✅  
   - D) I/O runs on a separate CPU core  

3. What's the output order?
   ```js
   console.log("1");
   setTimeout(() => console.log("2"), 0);
   console.log("3");
   ```
   - A) 1, 2, 3  
   - B) 1, 3, 2 ✅  
   - C) 2, 1, 3  
   - D) Error  
   *Explanation*: `setTimeout` is async. Even with 0ms, it's pushed to the callback queue. Sync code runs first.

4. The call stack handles:
   - A) Async operations  
   - B) Synchronous function execution ✅  
   - C) HTTP requests  
   - D) Memory allocation  

5. `process.nextTick()` runs:
   - A) On the next iteration of the event loop  
   - B) After all I/O events  
   - C) Before I/O events, at the end of the current operation ✅  
   - D) After `setTimeout`  

6. **Code Reading**:
   ```js
   setTimeout(() => console.log("A"), 100);
   setTimeout(() => console.log("B"), 0);
   console.log("C");
   ```
   Output order:
   - A) A, B, C  
   - B) C, A, B  
   - C) C, B, A ✅  
   - D) B, C, A  

---

### MODULE 5 — Callbacks, Promises & Async/Await (Hour 6–8)
**Concept**: Callbacks were Node's original async pattern. Promises improved readability. `async/await` makes async code look synchronous. All three are used in real codebases.

**Questions**:
1. A callback is:
   - A) A function that runs immediately  
   - B) A function passed to another function to call later ✅  
   - C) A type of promise  
   - D) A return value  

2. What problem did Promises solve?
   - A) Memory leaks  
   - B) Callback hell — deeply nested callbacks ✅  
   - C) CPU usage  
   - D) Module loading  

3. A Promise has three states:
   - A) start, middle, end  
   - B) pending, resolved, rejected  
   - C) pending, fulfilled, rejected ✅  
   - D) loading, done, error  

4. `async/await` is:
   - A) A replacement for Promises  
   - B) Syntactic sugar on top of Promises ✅  
   - C) A new runtime feature  
   - D) Synchronous code  

5. **Code Reading**: What does this log?
   ```js
   async function getData() {
     return 42;
   }
   getData().then(val => console.log(val));
   ```
   - A) `undefined`  
   - B) `Promise { 42 }`  
   - C) `42` ✅  
   - D) Error  

6. **What's Wrong?**
   ```js
   async function fetchData() {
     const data = fetch('https://api.example.com/data');
     console.log(data);
   }
   ```
   - A) `fetch` doesn't work in Node  
   - B) Missing `await` before `fetch()` ✅  
   - C) `async` functions can't use `fetch`  
   - D) Nothing is wrong  

7. How do you handle errors with `async/await`?
   - A) `.catch()`  
   - B) `try/catch` block ✅  
   - C) `if (error)`  
   - D) `Promise.reject()`  

8. `Promise.all([p1, p2, p3])` resolves when:
   - A) The first promise resolves  
   - B) All promises resolve ✅  
   - C) Any promise resolves  
   - D) The slowest promise fails  

---

### MODULE 6 — File System (fs module) (Hour 8–10)
**Concept**: The `fs` module lets Node read, write, delete, and watch files. Use `fs.promises` or the callback-based API. Always handle errors — files may not exist.

**Questions**:
1. To read a file asynchronously, you use:
   - A) `fs.readFileSync()`  
   - B) `fs.readFile()` ✅  
   - C) `fs.open()`  
   - D) `fs.get()`  

2. What's the difference between `readFile` and `readFileSync`?
   - A) Same function, different names  
   - B) `readFileSync` blocks the thread; `readFile` is async ✅  
   - C) `readFile` is faster  
   - D) `readFileSync` uses promises  

3. Which encoding returns a readable string (not a Buffer)?
   - A) `'binary'`  
   - B) `'base64'`  
   - C) `'utf8'` ✅  
   - D) No encoding needed  

4. **Code Reading**:
   ```js
   const fs = require('fs');
   fs.writeFile('hello.txt', 'Node is cool', (err) => {
     if (err) throw err;
     console.log('File saved!');
   });
   ```
   What happens if the file doesn't exist?
   - A) An error is thrown  
   - B) It's created automatically ✅  
   - C) Nothing happens  
   - D) It logs `undefined`  

5. `fs.appendFile()` does what?
   - A) Reads a file  
   - B) Replaces file contents  
   - C) Adds content to the end of a file ✅  
   - D) Deletes a file  

6. To delete a file:
   - A) `fs.delete()`  
   - B) `fs.remove()`  
   - C) `fs.unlink()` ✅  
   - D) `fs.destroy()`  

7. **What's Wrong?**
   ```js
   const fs = require('fs');
   const data = fs.readFile('data.txt', 'utf8');
   console.log(data);
   ```
   - A) `readFile` doesn't accept `'utf8'`  
   - B) `readFile` is async — `data` is `undefined`, use `readFileSync` or a callback ✅  
   - C) Missing error handling  
   - D) Nothing is wrong  

---

### MODULE 7 — HTTP Module & Building a Server (Hour 10–13)
**Concept**: Node's built-in `http` module lets you create web servers. You handle requests and send responses manually. This is the foundation Express is built on.

**Questions**:
1. Which built-in module creates HTTP servers?
   - A) `net`  
   - B) `http` ✅  
   - C) `server`  
   - D) `web`  

2. What does `req` represent in a request handler?
   - A) The server configuration  
   - B) The incoming HTTP request ✅  
   - C) The response to send  
   - D) A route definition  

3. `res.end()` does what?
   - A) Closes the server  
   - B) Sends the response and ends the connection ✅  
   - C) Throws an error  
   - D) Starts the response  

4. To set the HTTP status code:
   - A) `res.status = 200`  
   - B) `res.code(200)`  
   - C) `res.writeHead(200)` ✅  
   - D) `res.setStatus(200)`  

5. **Code Reading**:
   ```js
   const http = require('http');
   const server = http.createServer((req, res) => {
     res.writeHead(200, { 'Content-Type': 'text/plain' });
     res.end('Hello World');
   });
   server.listen(3000);
   ```
   When you visit `http://localhost:3000`:
   - A) You see an empty page  
   - B) You see `Hello World` ✅  
   - C) The server crashes  
   - D) JSON is returned  

6. `req.url` gives you:
   - A) The full domain  
   - B) The path of the request (e.g., `/about`) ✅  
   - C) The HTTP method  
   - D) The request body  

7. How do you read the request body from a POST request with raw `http`?
   - A) `req.body`  
   - B) `req.data`  
   - C) Collect `data` events then use the `end` event ✅  
   - D) `req.readBody()`  

---

### MODULE 8 — Express.js (Hour 13–17)
**Concept**: Express is a minimal web framework for Node. It adds routing, middleware, and request/response helpers on top of the raw `http` module. It's the most popular Node.js framework.

**Questions**:
1. Express is:
   - A) A built-in Node module  
   - B) A third-party npm package ✅  
   - C) A database  
   - D) A templating engine  

2. To install Express:
   - A) `node install express`  
   - B) `npm install express` ✅  
   - C) `npm get express`  
   - D) `require install express`  

3. What is middleware in Express?
   - A) A type of database query  
   - B) A function that runs between a request and response ✅  
   - C) A frontend library  
   - D) A route definition  

4. `app.use()` is used to:
   - A) Define a GET route  
   - B) Start the server  
   - C) Mount middleware ✅  
   - D) Read request headers  

5. To send JSON from a route:
   - A) `res.json({ key: 'value' })` ✅  
   - B) `res.send(JSON)`  
   - C) `res.write({ key: 'value' })`  
   - D) `JSON.send(res)`  

6. **Code Reading**:
   ```js
   const express = require('express');
   const app = express();
   
   app.get('/hello', (req, res) => {
     res.send('Hi there!');
   });
   
   app.listen(3000);
   ```
   A GET request to `/hello` returns:
   - A) JSON  
   - B) `Hi there!` ✅  
   - C) An error  
   - D) Nothing  

7. Route parameters are accessed via:
   - A) `req.query`  
   - B) `req.body`  
   - C) `req.params` ✅  
   - D) `req.headers`  

8. **What's Wrong?**
   ```js
   app.post('/data', (req, res) => {
     console.log(req.body);
     res.send('OK');
   });
   ```
   If `req.body` is `undefined`:
   - A) The route is wrong  
   - B) Missing `express.json()` middleware ✅  
   - C) Should use `app.get()`  
   - D) Nothing is wrong  

9. `next()` in middleware does what?
   - A) Stops request processing  
   - B) Sends the response  
   - C) Passes control to the next middleware/route ✅  
   - D) Restarts the server  

---

### MODULE 9 — Environment Variables & Security Basics (Hour 17–19)
**Concept**: Never hardcode secrets. Use environment variables (`.env` files with `dotenv` package). This is standard practice for API keys, DB passwords, and config.

**Questions**:
1. Why avoid hardcoding secrets in code?
   - A) It makes code slower  
   - B) They get committed to version control and exposed ✅  
   - C) Node can't read strings  
   - D) Environment variables are faster  

2. The popular package for loading `.env` files is:
   - A) `env-loader`  
   - B) `dotenv` ✅  
   - C) `config`  
   - D) `secrets`  

3. To access an environment variable in Node:
   - A) `env.MY_VAR`  
   - B) `process.env.MY_VAR` ✅  
   - C) `global.MY_VAR`  
   - D) `system.env('MY_VAR')`  

4. `.env` should be:
   - A) Committed to git  
   - B) Added to `.gitignore` ✅  
   - C) Stored in `node_modules`  
   - D) Named `.environment`  

5. `process.env.PORT || 3000` means:
   - A) Use port 3000 always  
   - B) Use `PORT` env var if set, otherwise default to 3000 ✅  
   - C) Use both ports  
   - D) Error if PORT is not set  

6. **What's Wrong?**
   ```js
   // server.js
   const DB_PASSWORD = "super_secret_123";
   ```
   - A) Passwords can't be strings  
   - B) Hardcoded secret — should use `process.env.DB_PASSWORD` ✅  
   - C) Missing `const`  
   - D) Nothing is wrong  

---

### MODULE 10 — Streams, Events & Production Patterns (Hour 19–24)
**Concept**: Streams process data in chunks (great for large files). The `EventEmitter` class is Node's pub/sub system. Production apps use error handling, logging, and graceful shutdown.

**Questions**:
1. A Node.js Stream is best for:
   - A) Small JSON objects  
   - B) Processing large files without loading everything into memory ✅  
   - C) Database queries  
   - D) HTML rendering  

2. The four types of streams are:
   - A) input, output, duplex, passthrough  
   - B) readable, writable, duplex, transform ✅  
   - C) read, write, pipe, stream  
   - D) sync, async, buffered, direct  

3. `pipe()` connects:
   - A) Two HTTP routes  
   - B) A readable stream to a writable stream ✅  
   - C) Two modules  
   - D) A callback to a promise  

4. `EventEmitter` is used to:
   - A) Emit HTTP requests  
   - B) Create custom events and listen for them ✅  
   - C) Handle file streams  
   - D) Manage process signals  

5. **Code Reading**:
   ```js
   const EventEmitter = require('events');
   const emitter = new EventEmitter();
   
   emitter.on('greet', (name) => {
     console.log(`Hello, ${name}!`);
   });
   
   emitter.emit('greet', 'Kibria');
   ```
   Output:
   - A) Nothing  
   - B) `Hello, undefined!`  
   - C) `Hello, Kibria!` ✅  
   - D) Error  

6. For graceful shutdown, you listen to:
   - A) `process.on('exit')`  
   - B) `process.on('SIGTERM')` ✅  
   - C) `app.close()`  
   - D) `server.stop()`  

7. **What's Wrong?**
   ```js
   const emitter = new EventEmitter();
   emitter.emit('data', 'hello');
   emitter.on('data', (msg) => console.log(msg));
   ```
   - A) `emit` is wrong  
   - B) The listener is added AFTER the event is emitted — it will never fire ✅  
   - C) `EventEmitter` import is missing  
   - D) Nothing is wrong  

8. Unhandled Promise rejections in production should be caught with:
   - A) `try/catch` everywhere  
   - B) `process.on('unhandledRejection', ...)` ✅  
   - C) `Promise.catch()`  
   - D) `app.use(errorHandler)`  

---

## 🔧 Backend Implementation (server.js)

```js
// server.js — Express backend with all API routes
const express = require('express');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Load curriculum
const curriculum = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'data/curriculum.json'), 'utf8')
);

// GET all modules (list)
app.get('/api/modules', (req, res) => {
  const summary = curriculum.modules.map(m => ({
    id: m.id,
    title: m.title,
    hours: m.hours,
    questionCount: m.questions.length,
  }));
  res.json(summary);
});

// GET a specific module with questions
app.get('/api/modules/:id', (req, res) => {
  const mod = curriculum.modules.find(m => m.id === parseInt(req.params.id));
  if (!mod) return res.status(404).json({ error: 'Module not found' });
  res.json(mod);
});

// POST save progress
app.post('/api/progress', (req, res) => {
  const { userId, moduleId, score, answers } = req.body;
  const progressPath = path.join(__dirname, 'data/progress.json');

  let progress = {};
  try {
    progress = JSON.parse(fs.readFileSync(progressPath, 'utf8'));
  } catch {
    progress = {};
  }

  if (!progress[userId]) progress[userId] = {};
  progress[userId][moduleId] = { score, answers, completedAt: new Date().toISOString() };

  fs.writeFileSync(progressPath, JSON.stringify(progress, null, 2));
  res.json({ saved: true, score });
});

// GET progress
app.get('/api/progress/:userId', (req, res) => {
  const progressPath = path.join(__dirname, 'data/progress.json');
  try {
    const progress = JSON.parse(fs.readFileSync(progressPath, 'utf8'));
    res.json(progress[req.params.userId] || {});
  } catch {
    res.json({});
  }
});

// POST evaluate answer
app.post('/api/evaluate', (req, res) => {
  const { moduleId, questionIndex, answer } = req.body;
  const mod = curriculum.modules.find(m => m.id === moduleId);
  if (!mod) return res.status(404).json({ error: 'Module not found' });

  const question = mod.questions[questionIndex];
  if (!question) return res.status(404).json({ error: 'Question not found' });

  const isCorrect = answer === question.correct;
  res.json({
    correct: isCorrect,
    explanation: question.explanation || '',
    correctAnswer: question.correct,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Node.js Mastery Platform running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('Shutting down gracefully...');
  process.exit(0);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
});
```

---

## 🎨 Frontend Design (public/index.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Node.js Mastery Terminal</title>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div id="app">
    <!-- Sidebar: module list -->
    <aside id="sidebar">
      <div class="sidebar-header">
        <span class="blink">▶</span> NODE.JS MASTERY
        <div class="subtitle">24-HOUR BOOTCAMP</div>
      </div>
      <div id="module-list"></div>
      <div id="overall-progress">
        <div class="label">OVERALL PROGRESS</div>
        <div class="progress-bar-outer">
          <div class="progress-bar-inner" id="overall-bar"></div>
        </div>
        <div id="overall-percent">0%</div>
      </div>
    </aside>

    <!-- Main area -->
    <main id="main">
      <!-- Welcome screen -->
      <div id="welcome-screen">
        <pre class="ascii-art">
 _   _           _        _  ___ 
| \ | | ___   __| | ___  | |/ / |
|  \| |/ _ \ / _` |/ _ \ | ' /| |
| |\  | (_) | (_| |  __/ | . \| |___
|_| \_|\___/ \__,_|\___| |_|\_\_____|
        </pre>
        <div class="welcome-text typewriter" id="welcome-msg">
          Welcome. You are about to master Node.js in 24 hours.<br>
          Pick a module. Answer questions. Level up.
        </div>
        <button id="start-btn" class="terminal-btn">[ INITIALIZE TRAINING ]</button>
      </div>

      <!-- Question area (hidden initially) -->
      <div id="question-area" class="hidden">
        <div id="module-title-bar"></div>
        <div id="concept-intro" class="concept-box"></div>
        <div id="progress-info"></div>
        
        <div id="question-box">
          <div id="question-text" class="typewriter"></div>
          <div id="code-block" class="hidden"></div>
          <div id="options"></div>
        </div>

        <div id="feedback-box" class="hidden">
          <div id="feedback-text"></div>
          <div id="explanation-text"></div>
          <button id="next-btn" class="terminal-btn">[ NEXT &gt; ]</button>
        </div>
      </div>

      <!-- Module complete (hidden initially) -->
      <div id="module-complete" class="hidden">
        <pre class="ascii-success">
 ██████╗ ██████╗ ███╗   ███╗██████╗ ██╗     ███████╗████████╗███████╗
██╔════╝██╔═══██╗████╗ ████║██╔══██╗██║     ██╔════╝╚══██╔══╝██╔════╝
██║     ██║   ██║██╔████╔██║██████╔╝██║     █████╗     ██║   █████╗  
██║     ██║   ██║██║╚██╔╝██║██╔═══╝ ██║     ██╔══╝     ██║   ██╔══╝  
╚██████╗╚██████╔╝██║ ╚═╝ ██║██║     ███████╗███████╗   ██║   ███████╗
 ╚═════╝ ╚═════╝ ╚═╝     ╚═╝╚═╝     ╚══════╝╚══════╝   ╚═╝   ╚══════╝
        </pre>
        <div id="module-score"></div>
        <div id="takeaway-box"></div>
        <button id="continue-btn" class="terminal-btn">[ NEXT MODULE ]</button>
      </div>
    </main>
  </div>
  <script src="app.js"></script>
</body>
</html>
```

---

## 🎨 CSS (public/style.css)

Full terminal aesthetic: dark background, green phosphor text, scanlines, blinking cursor, monospace everywhere.

Key CSS variables:
```css
:root {
  --bg: #0a0a0a;
  --green: #00ff41;
  --green-dim: #00aa2a;
  --green-bright: #39ff14;
  --amber: #ffb000;
  --red: #ff3131;
  --border: #1a3a1a;
  --font: 'JetBrains Mono', monospace;
}
```

Key components to style:
- `body`: `background: var(--bg)`, scanline overlay using `::before` pseudo-element with repeating linear gradient
- `.terminal-btn`: border `1px solid var(--green)`, background transparent, hover `background: var(--green)`, `color: black`
- `.progress-bar-outer`: border `1px solid var(--green)`, height `20px`
- `.progress-bar-inner`: background `var(--green)`, transition width
- `.option-btn`: full width, text-align left, monospace, green border, hover effect
- `.option-btn.correct`: background `rgba(0,255,65,0.2)`, border `var(--green-bright)`
- `.option-btn.wrong`: background `rgba(255,49,49,0.2)`, border `var(--red)`
- `.concept-box`: border-left `3px solid var(--amber)`, padding-left `1rem`, color `var(--amber)`
- `.code-block`: background `#111`, border `1px solid var(--border)`, padding `1rem`, white-space pre, overflow-x auto
- Typewriter animation: `@keyframes typewriter` with steps, apply with class `.typewriter`
- Blink animation: `@keyframes blink` opacity 0/1, apply to cursor elements
- CRT scanline: `body::after` with `repeating-linear-gradient` creating subtle scan lines

---

## ⚙️ Frontend Logic (public/app.js)

Core functions to implement:

```js
// State
let currentModule = null;
let currentQuestionIndex = 0;
let answers = [];
let userId = localStorage.getItem('userId') || generateId();

// Core flow
async function loadModules() { /* GET /api/modules, render sidebar */ }
async function startModule(id) { /* GET /api/modules/:id, show concept intro */ }
function showQuestion(index) { /* Render question + options */ }
async function submitAnswer(selected) { /* POST /api/evaluate, show feedback */ }
function nextQuestion() { /* Increment index or show module-complete */ }
async function saveProgress() { /* POST /api/progress */ }
function typewriter(element, text, speed=30) { /* Animated text rendering */ }
function updateProgressBar(moduleId, score) { /* Update sidebar + overall */ }
function generateId() { return 'user_' + Math.random().toString(36).substr(2,9); }
```

Keyboard shortcuts:
- Press `A`, `B`, `C`, `D` to select options
- Press `Enter` or `Space` on "Next" button
- Press `1`–`0` to jump to modules (after completing previous)

---

## 📦 package.json

```json
{
  "name": "nodejs-mastery",
  "version": "1.0.0",
  "description": "Interactive Node.js learning platform",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "build": "echo 'No build step needed'"
  },
  "dependencies": {
    "express": "^4.18.2",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

---

## 📄 data/curriculum.json Structure

```json
{
  "modules": [
    {
      "id": 1,
      "title": "What is Node.js?",
      "hours": "Hour 1",
      "intro": "Node.js is a JavaScript runtime built on Chrome's V8 engine...",
      "takeaway": "Node.js = JavaScript + V8 + libuv. It runs on the server, not in a browser. Its superpower is non-blocking I/O.",
      "questions": [
        {
          "text": "What JavaScript engine does Node.js use?",
          "code": null,
          "options": ["SpiderMonkey", "V8", "Chakra", "Hermes"],
          "correct": 1,
          "explanation": "V8 is Google's open-source JS engine, used in Chrome and Node.js."
        }
      ]
    }
  ]
}
```

Populate this file with ALL questions from the curriculum above (all 10 modules, all questions).

---

## 🚀 Setup Instructions (for Claude Code CLI)

Run these in order:

```bash
mkdir nodejs-mastery && cd nodejs-mastery
npm init -y
npm install express dotenv
npm install --save-dev nodemon
mkdir public data routes
touch server.js public/index.html public/style.css public/app.js data/curriculum.json .env .gitignore
```

`.env`:
```
PORT=3000
```

`.gitignore`:
```
node_modules/
.env
data/progress.json
```

Start dev server:
```bash
npm run dev
```

---

## 🔄 Upgrade & Improvement Instructions (for future Claude Code sessions)

When asked to **upgrade**, follow these priorities in order:

### Priority 1 — Add More Questions
Add questions to any module in `curriculum.json`. Keep the same JSON structure. Aim for 8–10 questions per module.

### Priority 2 — Add Timed Mode
Add a countdown timer per question (30 seconds). If time runs out, auto-submit as wrong. Show time taken per question in results.

### Priority 3 — Add Hint System
Each question can have a `"hint"` field. Add a `[?] HINT` button that reveals it (costs 50% of the question's XP value).

### Priority 4 — Add XP & Leveling System
- Each correct answer = 10 XP
- Hint used = 5 XP
- Module complete = 50 XP bonus
- Display level (every 100 XP = 1 level) in sidebar
- Store in `progress.json`

### Priority 5 — Add Code Sandbox (Stretch Goal)
Embed a simple `<textarea>` where users can type Node.js code and the backend runs it safely using `child_process.exec` in a sandboxed environment with a timeout. Show stdout/stderr output.

### Priority 6 — Add Dark/Light Theme Toggle
Add a `[THEME]` button in the header. Light theme uses `#f0f0f0` background with dark green text.

### Priority 7 — Responsive Mobile Layout
Make the sidebar collapsible on mobile (hamburger menu). Stack main/sidebar vertically below 768px.

---

## 🐛 Common Issues & Fixes

| Problem | Fix |
|---|---|
| `req.body` is undefined | Add `app.use(express.json())` before routes |
| Port already in use | Change PORT in `.env` or kill process: `lsof -ti:3000 \| xargs kill` |
| `curriculum.json` parse error | Validate JSON at jsonlint.com |
| Static files not loading | Ensure `app.use(express.static('public'))` is before routes |
| Progress not saving | Create `data/progress.json` as `{}` manually if it doesn't exist |
| nodemon not found | Run `npm install --save-dev nodemon` |

---

## ✅ Definition of Done

The platform is complete when:
- [ ] All 10 modules load from the API
- [ ] Each module shows concept intro, then questions one by one
- [ ] Correct/wrong feedback shown after each answer with explanation
- [ ] Progress saves to file and persists on page reload
- [ ] Sidebar shows module completion status
- [ ] Overall progress bar reflects completed modules
- [ ] Terminal aesthetic renders correctly
- [ ] Keyboard shortcuts A/B/C/D work for answering
- [ ] Server runs with `npm start`

---

*Generated by Claude for Kibria — Node.js 24-Hour Mastery Plan*
*Use this file with Claude Code CLI: `claude "Build the Node.js Mastery Platform from NODEJS_LEARNING_PLATFORM.md"`*
