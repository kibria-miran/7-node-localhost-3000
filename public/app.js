// === STATE ===
let currentModule = null;
let currentQuestionIndex = 0;
let answers = [];
let userId = localStorage.getItem('userId') || generateId();
let allModules = [];
let userProgress = {};

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', async () => {
  localStorage.setItem('userId', userId);
  await loadModules();
  await loadUserProgress();
  
  document.getElementById('start-btn').addEventListener('click', () => {
    document.getElementById('welcome-screen').classList.add('hidden');
    renderModuleList();
  });
});

// === UTILITY FUNCTIONS ===
function generateId() {
  return 'user_' + Math.random().toString(36).substr(2, 9);
}

async function loadModules() {
  const response = await fetch('/api/modules');
  allModules = await response.json();
}

async function loadUserProgress() {
  const response = await fetch(`/api/progress/${userId}`);
  userProgress = await response.json();
  updateOverallProgress();
}

function updateOverallProgress() {
  const completed = Object.keys(userProgress).length;
  const total = allModules.length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  document.getElementById('overall-bar').style.width = percent + '%';
  document.getElementById('overall-percent').textContent = percent + '%';
}

// === MODULE LIST ===
function renderModuleList() {
  const moduleList = document.getElementById('module-list');
  moduleList.innerHTML = '';
  
  allModules.forEach((module, index) => {
    const isCompleted = userProgress[module.id];
    const isLocked = index > 0 && !userProgress[allModules[index - 1].id];
    
    const div = document.createElement('div');
    div.className = 'module-item';
    if (isCompleted) div.classList.add('completed');
    if (isLocked) div.classList.add('locked');
    
    div.innerHTML = `
      <div class="module-title">Module ${module.id}: ${module.title}</div>
      <div class="module-meta">${module.hours} • ${module.questionCount} questions</div>
    `;
    
    if (!isLocked) {
      div.addEventListener('click', () => startModule(module.id));
    }
    
    moduleList.appendChild(div);
  });
}

// === START MODULE ===
async function startModule(id) {
  const response = await fetch(`/api/modules/${id}`);
  currentModule = await response.json();
  currentQuestionIndex = 0;
  answers = [];
  
  // Hide other screens
  document.getElementById('welcome-screen').classList.add('hidden');
  document.getElementById('module-complete').classList.add('hidden');
  
  // Show question area
  document.getElementById('question-area').classList.remove('hidden');
  
  // Set module title
  document.getElementById('module-title-bar').textContent = 
    `Module ${currentModule.id}: ${currentModule.title}`;
  
  // Show concept intro
  const conceptIntro = document.getElementById('concept-intro');
  conceptIntro.textContent = currentModule.intro;
  
  // Show first question
  showQuestion(0);
  
  // Update sidebar
  updateActiveModule(id);
}

function updateActiveModule(id) {
  document.querySelectorAll('.module-item').forEach((item, index) => {
    item.classList.remove('active');
    if (allModules[index].id === id) {
      item.classList.add('active');
    }
  });
}

// === SHOW QUESTION ===
function showQuestion(index) {
  currentQuestionIndex = index;
  const question = currentModule.questions[index];
  
  // Update progress info
  document.getElementById('progress-info').textContent = 
    `Question ${index + 1} of ${currentModule.questions.length}`;
  
  // Hide feedback
  document.getElementById('feedback-box').classList.add('hidden');
  
  // Show question text
  const questionText = document.getElementById('question-text');
  questionText.textContent = question.text;
  
  // Show code block if exists
  const codeBlock = document.getElementById('code-block');
  if (question.code) {
    codeBlock.textContent = question.code;
    codeBlock.classList.remove('hidden');
  } else {
    codeBlock.classList.add('hidden');
  }
  
  // Render options
  renderOptions(question.options);
}

function renderOptions(options) {
  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';
  
  options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = `[${String.fromCharCode(65 + index)}] ${option}`;
    btn.addEventListener('click', () => submitAnswer(index));
    optionsDiv.appendChild(btn);
  });
}

// === SUBMIT ANSWER ===
async function submitAnswer(selectedIndex) {
  const response = await fetch('/api/evaluate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      moduleId: currentModule.id,
      questionIndex: currentQuestionIndex,
      answer: selectedIndex
    })
  });
  
  const result = await response.json();
  answers.push({
    question: currentQuestionIndex,
    selected: selectedIndex,
    correct: result.correct
  });
  
  // Show feedback
  showFeedback(result, selectedIndex);
}

function showFeedback(result, selectedIndex) {
  // Disable all option buttons
  document.querySelectorAll('.option-btn').forEach((btn, index) => {
    btn.disabled = true;
    if (index === result.correctAnswer) {
      btn.classList.add('correct');
    }
    if (index === selectedIndex && !result.correct) {
      btn.classList.add('wrong');
    }
  });
  
  // Show feedback box
  const feedbackBox = document.getElementById('feedback-box');
  feedbackBox.classList.remove('hidden');
  
  const feedbackText = document.getElementById('feedback-text');
  feedbackText.textContent = result.correct ? '✓ CORRECT!' : '✗ INCORRECT';
  feedbackText.className = result.correct ? 'correct' : 'wrong';
  
  document.getElementById('explanation-text').textContent = result.explanation;
  
  // Setup next button
  const nextBtn = document.getElementById('next-btn');
  nextBtn.onclick = nextQuestion;
}

// === NEXT QUESTION ===
function nextQuestion() {
  if (currentQuestionIndex < currentModule.questions.length - 1) {
    showQuestion(currentQuestionIndex + 1);
  } else {
    showModuleComplete();
  }
}

// === MODULE COMPLETE ===
async function showModuleComplete() {
  document.getElementById('question-area').classList.add('hidden');
  document.getElementById('module-complete').classList.remove('hidden');
  
  const correctCount = answers.filter(a => a.correct).length;
  const total = answers.length;
  const score = Math.round((correctCount / total) * 100);
  
  document.getElementById('module-score').textContent = 
    `Score: ${correctCount}/${total} (${score}%)`;
  
  document.getElementById('takeaway-box').textContent = currentModule.takeaway;
  
  // Save progress
  await saveProgress(score);
  
  // Update UI
  await loadUserProgress();
  renderModuleList();
  
  // Setup continue button
  const continueBtn = document.getElementById('continue-btn');
  const nextModuleId = currentModule.id + 1;
  
  if (nextModuleId <= allModules.length) {
    continueBtn.textContent = '[ NEXT MODULE ]';
    continueBtn.onclick = () => startModule(nextModuleId);
  } else {
    continueBtn.textContent = '[ VIEW ALL MODULES ]';
    continueBtn.onclick = () => {
      document.getElementById('module-complete').classList.add('hidden');
      renderModuleList();
    };
  }
}

async function saveProgress(score) {
  await fetch('/api/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId,
      moduleId: currentModule.id,
      score,
      answers
    })
  });
}

// === KEYBOARD SHORTCUTS ===
document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  
  // A, B, C, D for options
  if (['A', 'B', 'C', 'D'].includes(key)) {
    const index = key.charCodeAt(0) - 65;
    const buttons = document.querySelectorAll('.option-btn:not(:disabled)');
    if (buttons[index]) {
      buttons[index].click();
    }
  }
  
  // Enter or Space for next button
  if ((e.key === 'Enter' || e.key === ' ') && !document.getElementById('feedback-box').classList.contains('hidden')) {
    e.preventDefault();
    document.getElementById('next-btn').click();
  }
});
