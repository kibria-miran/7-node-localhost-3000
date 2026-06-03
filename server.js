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
