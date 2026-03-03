// ═══════════════════════════════════════════════════════════════
// FranzRunna v3 – app.js
// ═══════════════════════════════════════════════════════════════

let selectedMode    = 'anfaenger';
let selectedContent = 'etre';
let currentGame     = null;

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function goMenu() {
  if (currentGame) { currentGame.destroy(); currentGame = null; }
  checkSalvage();
  showScreen('screen-menu');
}

function selectMode(m) {
  selectedMode = m;
  document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === m));
}

function selectContent(c) {
  selectedContent = c;
  document.querySelectorAll('[data-content]').forEach(b => b.classList.toggle('active', b.dataset.content === c));
}

function checkSalvage() {
  const saved = getSavedErrors();
  const notice  = document.getElementById('salvage-notice');
  const drillBtn = document.getElementById('btn-menu-drill');
  if (notice)   notice.style.display   = saved.length > 0 ? 'block' : 'none';
  if (drillBtn) drillBtn.style.display = saved.length > 0 ? 'block' : 'none';
  const cnt = document.getElementById('salvage-count');
  if (cnt) cnt.textContent = saved.length;
}

function startGame() {
  if (currentGame) { currentGame.destroy(); currentGame = null; }
  showScreen('screen-game');

  const canvas     = document.getElementById('game-canvas');
  const anchorBar  = document.getElementById('anchor-bar');
  const answerArea = document.getElementById('answer-area');

  // Canvas-Höhe = Bildschirm minus Anchor-Bar minus Answer-Area
  const barH    = anchorBar.offsetHeight  || 68;
  const boxH    = answerArea.offsetHeight || 96;
  const gameH   = Math.max(140, window.innerHeight - barH - boxH);

  canvas.width  = window.innerWidth;
  canvas.height = gameH;

  // Anchor-Label aus Vocab-DB
  const contentData = VOCAB_DB[selectedContent];
  const anchorLabel = document.getElementById('anchor-label-text');
  if (anchorLabel) anchorLabel.textContent = contentData.anchorLabel || 'Person';

  // Flash-Overlay leeren
  const fo = document.getElementById('flash-overlay');
  if (fo) fo.innerHTML = '';

  currentGame = new Game(canvas, selectedMode, selectedContent);
  currentGame.start();
}

function togglePause() {
  if (!currentGame) return;
  currentGame.paused = !currentGame.paused;
  const btn = document.getElementById('pause-btn');
  if (btn) btn.textContent = currentGame.paused ? '▶' : '⏸';
}

// ── GAME OVER ──
function showGameOver(stats) {
  showScreen('screen-gameover');

  document.getElementById('go-score').textContent       = stats.score;
  document.getElementById('go-correct').textContent     = stats.correctCount;
  document.getElementById('go-errors-count').textContent= stats.errorCount;
  document.getElementById('go-combo').textContent       = stats.comboMax;

  let rank = RANKS[0].title;
  for (const r of RANKS) { if (stats.score >= r.score) rank = r.title; }
  document.getElementById('go-rank').textContent = rank;

  // Freischaltbarer Spruch
  const unlocked = PHRASES.filter(p => stats.score >= p.score);
  const unlockPanel = document.getElementById('go-unlock');
  if (unlocked.length > 0) {
    const p = unlocked[unlocked.length - 1];
    document.getElementById('go-phrase-fr').textContent = p.fr;
    document.getElementById('go-phrase-de').textContent = p.de;
    unlockPanel.style.display = 'block';
  } else {
    unlockPanel.style.display = 'none';
  }

  // Fehler – DEDUPLIZIERT (gleiche anchor+correct Kombination nur einmal)
  const errPanel = document.getElementById('go-errors-panel');
  const errList  = document.getElementById('go-error-list');
  const drillBtn = document.getElementById('drill-btn');
  errList.innerHTML = '';

  // stats.errors ist bereits dedupliziert (aus game.js seenErrors)
  if (stats.errors.length > 0) {
    errPanel.style.display = 'block';
    if (drillBtn) drillBtn.style.display = 'block';
    stats.errors.forEach(e => {
      const d = document.createElement('div');
      d.className = 'error-entry';
      d.innerHTML = `
        <span class="err-wrong">${e.anchor} → ${e.wrong}</span>
        <span class="err-arrow">→ sollte sein:</span>
        <span class="err-correct">${e.correct}</span>
        <span class="err-bridge">${e.bridge}</span>`;
      errList.appendChild(d);
    });
  } else {
    errPanel.style.display = 'none';
    if (drillBtn) drillBtn.style.display = 'none';
  }
}

// ── DRILL ──
let drillQueue = [];
let drillIdx   = 0;

function startDrill() {
  const saved = getSavedErrors();
  if (!saved.length) return;
  drillQueue = [...saved].sort(() => Math.random() - 0.5);
  drillIdx   = 0;
  showScreen('screen-drill');
  renderDrillCard();
}

function renderDrillCard() {
  const e = drillQueue[drillIdx];
  document.getElementById('drill-progress').textContent = `${drillIdx+1} / ${drillQueue.length}`;
  document.getElementById('drill-prompt').textContent   = `${e.anchor} → ?`;
  document.getElementById('drill-answer').textContent   = e.correct;
  document.getElementById('drill-bridge').textContent   = e.bridge;
  document.getElementById('drill-answer').style.display = 'none';
  document.getElementById('drill-bridge').style.display = 'none';
  document.getElementById('drill-show-btn').style.display = 'block';
  document.getElementById('drill-next-btn').style.display = 'none';
}

function drillReveal() {
  document.getElementById('drill-answer').style.display = 'block';
  document.getElementById('drill-bridge').style.display = 'block';
  document.getElementById('drill-show-btn').style.display = 'none';
  document.getElementById('drill-next-btn').style.display = 'block';
}

function drillNext() {
  drillIdx++;
  if (drillIdx >= drillQueue.length) {
    clearErrors();
    checkSalvage();
    goMenu();
  } else {
    renderDrillCard();
  }
}

// ── LOCAL STORAGE ──
const LS_KEY = 'franzrunna_v3_errors';

function saveErrors(newErrors) {
  if (!newErrors || !newErrors.length) return;
  const existing = getSavedErrors();
  const map = {};
  for (const e of [...existing, ...newErrors]) map[`${e.anchor}||${e.correct}`] = e;
  try { localStorage.setItem(LS_KEY, JSON.stringify(Object.values(map))); } catch {}
}

function getSavedErrors() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; } catch { return []; }
}

function clearErrors() {
  try { localStorage.removeItem(LS_KEY); } catch {}
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  checkSalvage();
  showScreen('screen-menu');
});
