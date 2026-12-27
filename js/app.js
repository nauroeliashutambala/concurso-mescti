
'use strict';

// =============================================
// UTILITÁRIOS
// =============================================

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
'&':'&amp;',
'<':'&lt;',
'>':'&gt;',
'"':'&quot;',
"'":'&#39;'
}[c]));

const STORAGE = {
progress: 'cp_progress',
history: 'cp_history',
theme: 'cp_theme',
pdfs: 'cp_pdfs'
};

function readStorage(key, fallback) {
try {
return JSON.parse(localStorage.getItem(key)) ?? fallback;
} catch {
return fallback;
}
}

function saveStorage(key, value) {
try {
localStorage.setItem(key, JSON.stringify(value));
} catch (error) {
console.warn(error);
toast('Não foi possível guardar os dados.');
}
}

function toast(message) {
const el = $('#toast');
if (!el) return;
el.textContent = message;
el.classList.add('show');
clearTimeout(window.toastTimer);
window.toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}


// =============================================
// NAVEGAÇÃO
// =============================================

function showPage(id) {

const page = document.getElementById(id);
if (!page) return;

$$('.page').forEach(p => p.classList.toggle('active', p.id === id));

$$('.nav-item[data-page]').forEach(b => {
b.classList.toggle('active', b.dataset.page === id);
});

const titles = {
dashboard: 'Dashboard',
studies: 'Disciplinas',
subject: 'Disciplina',
lesson: 'Aula',
exams: 'Provas e simulados',
flashcards: 'Flashcards',
history: 'Histórico',
library: 'Biblioteca'
};

$('#pageTitle').textContent = titles[id] || id;

$('#sidebar').classList.remove('open');

window.scrollTo({top:0,behavior:'smooth'});

}

$$('.nav-item[data-page]').forEach(button => {
button.addEventListener('click', () => showPage(button.dataset.page));
});

$$('[data-go]').forEach(button => {
button.addEventListener('click', () => showPage(button.dataset.go));
});

$('#menuBtn').addEventListener('click', () => {
$('#sidebar').classList.toggle('open');
});


// =============================================
// PROGRESSO
// =============================================

let currentSubjectId = null;

function getProgress() {
return readStorage(STORAGE.progress, {});
}

function completeTopic(subjectId, index) {

const progress = getProgress();

if (!progress[subjectId]) {
progress[subjectId] = [];
}

if (!progress[subjectId].includes(index)) {
progress[subjectId].push(index);
}

saveStorage(STORAGE.progress, progress);

toast('Tema concluído com sucesso.');

renderStudies();
renderDashboard();
openTopic(index);

}

function subjectProgress(subject) {

const progress = getProgress();

const done = progress[subject.id] || [];

return Math.round(done.length / subject.topics.length * 100);

}

function totalCompleted() {

const progress = getProgress();

return Object.values(progress).reduce((sum, arr) => sum + arr.length, 0);

}


// =============================================
// DASHBOARD
// =============================================

function renderDashboard() {

$('#statSubjects').textContent = subjects.length;

$('#statCompleted').textContent = totalCompleted();

const history = readStorage(STORAGE.history, []);

$('#statExams').textContent = history.length;

const average = history.length
? Math.round(history.reduce((s, x) => s + x.percent, 0) / history.length)
: 0;

$('#statAverage').textContent = average + '%';

$('#continueList').innerHTML = subjects.slice(0, 5).map(subject => {

const progress = subjectProgress(subject);

return `

<div class="continue-item">

<strong>${escapeHTML(subject.title)}</strong>

<small>${progress}% concluído</small>

<div class="mini-progress">
<span style="width:${progress}%"></span>
</div>

</div>

`;

}).join('');

const recent = history.slice(-5).reverse();

$('#dashboardHistory').innerHTML = recent.length
? recent.map(x => `
<div class="continue-item">
<strong>${escapeHTML(x.name)}</strong>
<small>${escapeHTML(x.date)} — ${x.percent}%</small>
</div>
`).join('')
: '<p class="text-secondary">Ainda não existem avaliações.</p>';

}


// =============================================
// DISCIPLINAS
// =============================================

function renderStudies(filter = 'Todos', search = '') {

const grid = $('#studyGrid');

const query = search.trim().toLowerCase();

const filtered = subjects.filter(subject => {

const categoryMatch = filter === 'Todos' || subject.category === filter;

const searchMatch =
subject.title.toLowerCase().includes(query) ||
subject.topics.some(t => t.toLowerCase().includes(query));

return categoryMatch && searchMatch;

});

grid.innerHTML = filtered.map(subject => {

const progress = subjectProgress(subject);

return `

<article class="study-card">

<div class="card-meta">
<span>${escapeHTML(subject.category)}</span>
<span>${subject.topics.length} temas</span>
</div>

<div class="exam-symbol mt-3">
<i class="bi ${escapeHTML(subject.icon)}"></i>
</div>

<h3>${escapeHTML(subject.title)}</h3>

<p>${subject.topics.length} temas disponíveis para estudo.</p>

<div class="card-progress">

<div><span style="width:${progress}%"></span></div>

<strong>${progress}%</strong>

</div>

<button class="btn-primary-custom w-100 mt-4" data-subject="${escapeHTML(subject.id)}">
Abrir disciplina
</button>

</article>

`;

}).join('') || '<p>Nenhuma disciplina encontrada.</p>';

$$('[data-subject]', grid).forEach(button => {
button.addEventListener('click', () => openSubject(button.dataset.subject));
});

}

$$('.filter').forEach(button => {

button.addEventListener('click', () => {

$$('.filter').forEach(b => b.classList.remove('active'));

button.classList.add('active');

renderStudies(button.dataset.filter, $('#globalSearch').value);

});

});


// =============================================
// PESQUISA GLOBAL
// =============================================

$('#globalSearch').addEventListener('input', event => {

const value = event.target.value.trim();

if (value) {
showPage('studies');
}

const activeFilter = $('.filter.active')?.dataset.filter || 'Todos';

renderStudies(activeFilter, value);

});


// =============================================
// ABRIR DISCIPLINA
// =============================================

function openSubject(id) {

const subject = subjects.find(s => s.id === id);

if (!subject) return;

currentSubjectId = id;

const progress = subjectProgress(subject);

const completed = getProgress()[id] || [];

$('#subjectContent').innerHTML = `

<div class="subject-hero">

<div>
<span class="eyebrow">CENTRO DE APRENDIZAGEM</span>
<h1>${escapeHTML(subject.title)}</h1>
<p>${subject.topics.length} temas disponíveis</p>
</div>

<div class="subject-progress">
<strong>${progress}%</strong>
<span>concluído</span>
</div>

</div>

<div class="topic-layout">

<aside class="topic-summary">

<span class="small-label">RESUMO</span>

<h2>${subject.topics.length} temas</h2>

<p>Estuda cada tema, compreende os conceitos e resolve os exercícios de preparação.</p>

<p>${completed.length} temas concluídos.</p>

</aside>

<div class="topic-list">

${subject.topics.map((topic,index) => `

<button class="topic-row" data-topic="${index}">

<span class="topic-number">
${String(index+1).padStart(2,'0')}
</span>

<span class="topic-name">

<strong>${escapeHTML(topic)}</strong>

<small>
${completed.includes(index) ? '✓ Concluído' : 'Resumo • Explicação • Exercício'}
</small>

</span>

<span class="topic-arrow">→</span>

</button>

`).join('')}

</div>

</div>

`;

$$('[data-topic]').forEach(button => {
button.addEventListener('click', () => openTopic(Number(button.dataset.topic)));
});

showPage('subject');

}


// =============================================
// AULAS
// =============================================

function genericGuide(topic, subject) {

return {

duration: '10 min',
level: 'Introdução',

introduction: `${topic} é um dos temas da disciplina ${subject.title}. O estudo deve começar pela definição, finalidade, características e aplicação prática.`,

objectives: [
`Compreender o conceito de ${topic}.`,
'Identificar os principais elementos.',
'Aplicar os conhecimentos em exercícios.'
],

sections: [

{
title: 'Conceito e enquadramento',
text: `O tema ${topic} deve ser analisado no contexto da disciplina e do programa do concurso.`,
points: [
'Identificar o conceito fundamental.',
'Compreender a sua finalidade.',
'Relacionar com outros conhecimentos da disciplina.'
]
},

{
title: 'Aplicação prática',
text: 'A compreensão teórica deve ser acompanhada de exemplos e exercícios.',
points: [
'Analisar situações concretas.',
'Identificar os dados relevantes.',
'Aplicar os conceitos estudados.'
]
}

],

example: `Uma questão de prova apresenta uma situação relacionada com ${topic}.`,

exampleSolution: 'Identifica o conceito, analisa os elementos apresentados e escolhe a resposta que corresponde à definição e às regras estudadas.',

summary: `Revê a definição de ${topic}, as suas características e a sua aplicação.`,

pitfalls: [
'Memorizar sem compreender.',
'Ignorar os conceitos fundamentais.',
'Responder sem analisar o enunciado.'
],

question: `Qual é a melhor forma de estudar ${topic}?`,

answer: 'Compreender a definição, identificar os elementos essenciais, analisar exemplos e resolver exercícios relacionados com o tema.',

examTip: 'Transforma o título do tema numa pergunta e tenta responder sem consultar os apontamentos.'

};

}

function getGuide(topic, subject) {
return topicGuides[topic] || genericGuide(topic, subject);
}

function openTopic(index) {

const subject = subjects.find(s => s.id === currentSubjectId);

if (!subject || !subject.topics[index]) return;

const topic = subject.topics[index];

const guide = getGuide(topic, subject);

const completed = getProgress()[subject.id]?.includes(index);

$('#lessonContent').innerHTML = `

<div class="lesson-header">

<span class="eyebrow">${escapeHTML(subject.title)}</span>

<h1>${escapeHTML(topic)}</h1>

<p>${guide.duration} de leitura • ${guide.level}</p>

</div>

<article class="lesson-layout">

<div class="lesson-main">

<section class="lesson-section">

<span class="lesson-kicker">01 · CONTEXTO</span>

<h2>O que vais aprender</h2>

<p>${escapeHTML(guide.introduction)}</p>

<ul>
${guide.objectives.map(x => `<li>${escapeHTML(x)}</li>`).join('')}
</ul>

</section>

<section class="lesson-section">

<span class="lesson-kicker">02 · CONTEÚDO</span>

<h2>Explicação</h2>

${guide.sections.map(section => `

<div class="explanation-block">

<h3>${escapeHTML(section.title)}</h3>

<p>${escapeHTML(section.text)}</p>

<ul>
${section.points.map(x => `<li>${escapeHTML(x)}</li>`).join('')}
</ul>

</div>

`).join('')}

</section>

<section class="lesson-section">

<span class="lesson-kicker">03 · APLICAÇÃO</span>

<h2>Exemplo prático</h2>

<div class="example-box">

<strong>Situação</strong>

<p>${escapeHTML(guide.example)}</p>

<strong>Análise</strong>

<p>${escapeHTML(guide.exampleSolution)}</p>

</div>

</section>

<section class="lesson-section">

<span class="lesson-kicker">04 · REVISÃO</span>

<h2>Resumo</h2>

<div class="summary-box">${escapeHTML(guide.summary)}</div>

<h3 class="mt-4">Erros a evitar</h3>

<ul>
${guide.pitfalls.map(x => `<li>${escapeHTML(x)}</li>`).join('')}
</ul>

</section>

<section class="lesson-section">

<span class="lesson-kicker">05 · EXERCÍCIO</span>

<h2>Questão de treino</h2>

<p><strong>${escapeHTML(guide.question)}</strong></p>

<details>
<summary>Ver resposta</summary>
<p>${escapeHTML(guide.answer)}</p>
</details>

<button id="markComplete" class="btn-primary-custom mt-4">
${completed ? 'Tema concluído ✓' : 'Marcar como concluído'}
</button>

</section>

${['gerais','administracao','superior'].includes(subject.id) ? `
<aside class="editorial-note">
<strong>Nota:</strong> Confirma sempre as normas e a legislação em vigor nas fontes oficiais. Este conteúdo é material didáctico e não substitui o edital.
</aside>
` : ''}

</div>

<aside class="lesson-aside">

<span class="small-label">ROTEIRO DE ESTUDO</span>

<h3>Objectivos</h3>

<ol>
${guide.objectives.map(x => `<li>${escapeHTML(x)}</li>`).join('')}
</ol>

<div class="aside-tip">

<strong>Dica de revisão</strong>

<p>${escapeHTML(guide.examTip)}</p>

</div>

<button id="nextTopic" class="lesson-next">
Próximo tema →
</button>

</aside>

</article>

`;

$('#markComplete').addEventListener('click', () => {
completeTopic(subject.id,index);
});

$('#nextTopic').addEventListener('click', () => {

if (index + 1 < subject.topics.length) {
openTopic(index+1);
} else {
openSubject(subject.id);
}

});

showPage('lesson');

}


// =============================================
// SISTEMA DE PROVAS
// =============================================

let currentQuestions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;
let examName = '';
let examSeconds = 0;
let examInterval = null;

function startExam(type) {

if (type === 'geral') {

currentQuestions = [...questions];

} else {

currentQuestions = questions.filter(q => q.subject === type);

}

if (!currentQuestions.length) {
toast('Não existem questões disponíveis.');
return;
}

currentQuestions = currentQuestions.slice();

currentQuestions.sort(() => Math.random() - .5);

examName = type === 'geral' ? 'Simulado geral' : subjects.find(s => s.id === type)?.title || type;

currentQuestion = 0;
score = 0;
examSeconds = 0;

$('#quizModal').classList.add('open');

$('#quizModal').setAttribute('aria-hidden','false');

renderQuestion();

clearInterval(examInterval);

examInterval = setInterval(() => {

examSeconds++;

const min = String(Math.floor(examSeconds/60)).padStart(2,'0');
const sec = String(examSeconds%60).padStart(2,'0');

$('#quizTimer').textContent = `${min}:${sec}`;

},1000);

}

$$('.start-exam').forEach(button => {
button.addEventListener('click', () => startExam(button.dataset.exam));
});

$('#dashboardExam').addEventListener('click', () => startExam('geral'));

function renderQuestion() {

answered = false;
selectedAnswer = null;

const q = currentQuestions[currentQuestion];

$('#quizTitle').textContent = examName;

$('#quizCounter').textContent =
`Questão ${currentQuestion+1} de ${currentQuestions.length}`;

$('#quizProgress').style.width =
`${(currentQuestion+1)/currentQuestions.length*100}%`;

$('#quizContent').innerHTML = `

<div class="question-text">${escapeHTML(q.question)}</div>

<div class="answers">

${q.answers.map((answer,i) => `

<button class="answer" data-answer="${i}">

${String.fromCharCode(65+i)}. ${escapeHTML(answer)}

</button>

`).join('')}

</div>

<div id="explanation"></div>

<div class="quiz-footer">

<button id="answerBtn" class="btn-primary-custom" disabled>
Responder
</button>

</div>

`;

$$('[data-answer]').forEach(button => {

button.addEventListener('click', () => {

if (answered) return;

$$('[data-answer]').forEach(b => b.classList.remove('selected'));

button.classList.add('selected');

selectedAnswer = Number(button.dataset.answer);

$('#answerBtn').disabled = false;

});

});

$('#answerBtn').addEventListener('click', submitAnswer);

}

function submitAnswer() {

if (answered || selectedAnswer === null) return;

answered = true;

const q = currentQuestions[currentQuestion];

if (selectedAnswer === q.correct) score++;

$$('[data-answer]').forEach((button,i) => {

if (i === q.correct) button.classList.add('correct');

if (i === selectedAnswer && i !== q.correct) button.classList.add('wrong');

});

$('#explanation').innerHTML = `

<div class="example-box mt-3">

<strong>${selectedAnswer === q.correct ? 'Resposta correcta!' : 'Resposta incorrecta.'}</strong>

<p>${escapeHTML(q.explanation || 'Revê o conteúdo desta matéria.')}</p>

</div>

`;

$('#answerBtn').textContent =
currentQuestion === currentQuestions.length-1
? 'Ver resultado'
: 'Próxima questão';

$('#answerBtn').onclick = () => {

if (currentQuestion < currentQuestions.length-1) {

currentQuestion++;

renderQuestion();

} else {

showResult();

}

};

}

function showResult() {

clearInterval(examInterval);

const total = currentQuestions.length;

const percent = Math.round(score/total*100);

const history = readStorage(STORAGE.history,[]);

history.push({

name: examName,
score,
total,
percent,
date: new Date().toLocaleString('pt-AO')

});

saveStorage(STORAGE.history,history);

$('#quizCounter').textContent = 'Avaliação concluída';

$('#quizProgress').style.width = '100%';

$('#quizContent').innerHTML = `

<div class="text-center py-4">

<div style="font-size:65px;font-weight:800;color:var(--primary)">
${percent}%
</div>

<h3>${score} de ${total} respostas certas</h3>

<p class="text-secondary">
${percent >= 70 ? 'Bom resultado. Continua a evoluir.' : 'Precisas de rever os conteúdos e praticar mais.'}
</p>

<div class="example-box mt-4">
Tempo utilizado: ${Math.floor(examSeconds/60)} minutos e ${examSeconds%60} segundos.
</div>

<button class="btn-primary-custom mt-4" id="finishExam">
Concluir avaliação
</button>

</div>

`;

$('#finishExam').addEventListener('click', closeQuiz);

renderDashboard();

renderHistory();

}

function closeQuiz() {

clearInterval(examInterval);

$('#quizModal').classList.remove('open');

$('#quizModal').setAttribute('aria-hidden','true');

}

$('#closeQuiz').addEventListener('click',closeQuiz);

$('#quizModal').addEventListener('click',e => {
if (e.target === $('#quizModal')) closeQuiz();
});


// =============================================
// FLASHCARDS
// =============================================

let flashIndex = 0;
const flashHistory = [];
let historyPos = -1;

function pickRandomIndex(excludeIndex) {
  if (flashcards.length <= 1) return 0;

  let nextIndex = excludeIndex;
  while (nextIndex === excludeIndex) {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      nextIndex = buf[0] % flashcards.length;
    } else {
      nextIndex = Math.floor(Math.random() * flashcards.length);
    }
  }
  return nextIndex;
}

function renderFlashcard() {
  if (!Array.isArray(flashcards) || flashcards.length === 0) return;

  if (flashHistory.length === 0) {
    flashIndex = pickRandomIndex(-1);
    flashHistory.push(flashIndex);
    historyPos = 0;
  }

  const card = flashcards[flashIndex];

  $('#flashQuestion').textContent = card.question;
  $('#flashAnswer').textContent = card.answer;
  $('#flashCounter').textContent = `${historyPos + 1} / ${flashcards.length}`;
  $('#flashcard').classList.remove('flipped');
}

$('#flashcard').addEventListener('click', () => {
  $('#flashcard').classList.toggle('flipped');
});

$('#flashNext').addEventListener('click', () => {
  if (historyPos < flashHistory.length - 1) {
    historyPos += 1;
    flashIndex = flashHistory[historyPos];
  } else {
    const nextIndex = pickRandomIndex(flashIndex);
    flashHistory.push(nextIndex);
    historyPos = flashHistory.length - 1;
    flashIndex = nextIndex;
  }
  renderFlashcard();
});

$('#flashPrevious').addEventListener('click', () => {
  if (historyPos > 0) {
    historyPos -= 1;
    flashIndex = flashHistory[historyPos];
    renderFlashcard();
  }
});

// =============================================
// HISTÓRICO
// =============================================

function renderHistory() {

const history = readStorage(STORAGE.history,[]);

$('#historyTable').innerHTML = history.length

? history.slice().reverse().map(item => `

<tr>

<td>${escapeHTML(item.date)}</td>

<td>${escapeHTML(item.name)}</td>

<td>${item.score}/${item.total}</td>

<td><strong>${item.percent}%</strong></td>

</tr>

`).join('')

: '<tr><td colspan="4" class="text-center">Ainda não existem provas realizadas.</td></tr>';

}


// =============================================
// BIBLIOTECA PDF
// =============================================

let pdfURLs = [];

$('#pdfInput').addEventListener('change',event => {

const files = Array.from(event.target.files);

files.forEach(file => {

if (file.type !== 'application/pdf') return;

const url = URL.createObjectURL(file);

pdfURLs.push(url);

const item = document.createElement('div');

item.className = 'pdf-item';

const name = document.createElement('span');
name.textContent = file.name;

const link = document.createElement('a');
link.href = url;
link.target = '_blank';
link.rel = 'noopener';
link.textContent = 'Abrir PDF';

item.append(name,link);

$('#pdfList').appendChild(item);

});

toast('Materiais adicionados à biblioteca.');

event.target.value = '';

});


// =============================================
// TEMA
// =============================================

function applyTheme() {

const theme = localStorage.getItem(STORAGE.theme);

document.body.classList.toggle('dark',theme === 'dark');

}

$('#themeBtn').addEventListener('click',() => {

const dark = document.body.classList.toggle('dark');

localStorage.setItem(STORAGE.theme,dark ? 'dark' : 'light');

});


// =============================================
// INICIALIZAÇÃO
// =============================================

function init() {

renderStudies();

renderDashboard();

renderHistory();

renderFlashcard();

applyTheme();

}

init();

