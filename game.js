// ═══════════════════════════════════════════════════════════════
// FranzRunna v4 – game.js
// Kern-Idee:
//   Linke Box  = immer der Anker (das deutsche Wort / Pronomen)
//   Rechte Box = wechselt mit jedem Emoji-Spawn:
//                entweder richtige Übersetzung (stehen bleiben)
//                oder Falle (springen)
//   Das Emoji selbst ist nur das visuelle Objekt – kein Info-Träger
// ═══════════════════════════════════════════════════════════════

const EMOJIS = ['🥖','🥐','🧀','🍷','🫘','🧅','🌂','🥨','🧆','🍋'];

class Game {
  constructor(canvas, mode, contentKey) {
    this.canvas  = canvas;
    this.ctx     = canvas.getContext('2d');
    this.mode    = mode;
    this.content = VOCAB_DB[contentKey];
    this.W       = canvas.width;
    this.H       = canvas.height;
    this.groundY = this.H - 36;

    this.baseSp = mode === 'anfaenger' ? 2.2 : 3.6;
    this.capSp  = mode === 'anfaenger' ? 3.4 : 5.6;
    this.speed  = this.baseSp;

    this.lives         = 1;
    this.score         = 0;
    this.combo         = 0;
    this.comboMax      = 0;
    this.correctCount  = 0;
    this.errorCount    = 0;
    this.sessionErrors = [];
    this.seenErrors    = {};
    this.paused        = false;
    this.dead          = false;

    this.pairsOrder     = this.shufflePairs();
    this.pairIndex      = 0;
    this.currentPair    = this.pairsOrder[0];
    this.anchorHitCount = 0;
    this.anchorLimit    = mode === 'anfaenger' ? 4 : 6;

    // Objekte
    this.objects    = [];
    this.spawnTimer = 0;
    this.spawnGap   = mode === 'anfaenger' ? 145 : 105;

    // Was zeigt gerade die rechte Box?
    // Wird bei jedem Spawn gesetzt, BEVOR das Objekt den Spieler erreicht
    this.rightBoxIsCorrect = true;
    this.rightBoxWord      = this.currentPair.correct;

    this.slowmo      = false;
    this.slowmoTimer = 0;

    this.char = {
      x: this.W * 0.18, y: this.groundY,
      vy: 0, onGround: true,
      frame: 0, frameTick: 0,
    };
    this.bgScroll = 0;

    this._onKey   = this.onKey.bind(this);
    this._onTouch = this.onTouch.bind(this);
    document.addEventListener('keydown', this._onKey);
    canvas.addEventListener('touchstart', this._onTouch, { passive: false });
    canvas.addEventListener('mousedown',  this._onTouch);

    this.raf = null;

    // UI init
    this.setLeftBox(this.currentPair.anchor);
    this.setRightBox(this.currentPair.correct, true);
    this.updateLivesUI();
    this.updateScoreUI();

    const cn = document.getElementById('content-name-display');
    if (cn) cn.textContent = this.content.name;
    const al = document.getElementById('anchor-label-text');
    if (al) al.textContent = this.content.anchorLabel || 'Person';
  }

  // ── Pair Management ──
  shufflePairs() {
    const p = [...this.content.pairs];
    for (let i = p.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
    return p;
  }

  nextPair() {
    this.pairIndex      = (this.pairIndex + 1) % this.pairsOrder.length;
    this.currentPair    = this.pairsOrder[this.pairIndex];
    this.anchorHitCount = 0;

    // Linke Box mit neuem Anker aktualisieren
    this.setLeftBox(this.currentPair.anchor);

    // Rechte Box kurz neutral setzen bis nächstes Spawn
    this.setRightBox('…', true);

    // Anchor-Wort oben animieren
    const el = document.getElementById('anchor-word-display');
    if (el) {
      el.textContent = this.currentPair.anchor;
      el.classList.remove('pulse');
      void el.offsetWidth;
      el.classList.add('pulse');
    }
  }

  // ── Box-Update ──
  setLeftBox(word) {
    const el = document.getElementById('box-left-word');
    if (el) el.textContent = word;
  }

  // isCorrect = ob dieses Wort die richtige Antwort ist
  setRightBox(word, isCorrect) {
    this.rightBoxIsCorrect = isCorrect;
    this.rightBoxWord      = word;

    const wordEl = document.getElementById('box-right-word');
    const box    = document.getElementById('answer-box-right');
    if (wordEl) wordEl.textContent = word;

    // Box-Stil: Falle = leicht gedimmt, richtig = normal
    // Kein starkes Signal – Spieler soll selbst denken
    if (box) {
      box.classList.remove('is-correct', 'is-wrong');
      box.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    }
  }

  flashBox(side, success) {
    const id = side === 'left' ? 'answer-box-left' : 'answer-box-right';
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('flash-win', 'flash-hit');
    void el.offsetWidth;
    el.classList.add(success ? 'flash-win' : 'flash-hit');
  }

  // ── UI ──
  updateLivesUI() {
    for (let i = 1; i <= 3; i++) {
      const p = document.getElementById('pip' + i);
      if (p) p.classList.toggle('dead', i > this.lives);
    }
  }

  updateScoreUI() {
    const sc = document.getElementById('hud-score');
    if (sc) sc.textContent = this.score;
    const cb = document.getElementById('hud-combo');
    if (cb) {
      if (this.combo >= 2) {
        cb.classList.add('visible');
        cb.textContent = `×${this.comboMult()} COMBO`;
      } else {
        cb.classList.remove('visible');
      }
    }
  }

  comboMult() { return Math.min(5, Math.floor(this.combo / 3) + 1); }

  // ── Input ──
  onKey(e) {
    if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); this.tryJump(); }
    if (e.code === 'Escape') togglePause();
  }
  onTouch(e) { if (e.cancelable) e.preventDefault(); this.tryJump(); }
  tryJump() {
    if (this.paused || this.dead) return;
    if (this.char.onGround) {
      // Flache Parabel: niedrige Gravitation = längere Luftzeit
      this.char.vy = -13;
      this.char.onGround = false;
    }
  }

  // ── Spawn ──
  // Beim Spawn wird entschieden ob die rechte Box richtig oder falsch zeigt.
  // Das Emoji-Objekt trägt diese Information intern, damit die Kollision
  // weiß was zu tun ist – aber visuell sieht der Spieler NUR die Boxen.
  spawnObject() {
    const pair = this.currentPair;
    const isSlowmo  = !this.slowmo && Math.random() < 0.04;

    // Richtig oder Falle?
    const isCorrect = Math.random() > (this.mode === 'anfaenger' ? 0.52 : 0.60);

    // Welches Wort zeigt die rechte Box?
    let displayWord;
    if (isSlowmo) {
      displayWord = '⭐ RALENTI';
    } else if (isCorrect) {
      displayWord = pair.correct;
    } else {
      const pool = pair.pool.filter(w => w !== pair.correct);
      displayWord = pool[Math.floor(Math.random() * pool.length)] || pair.pool[0];
    }

    // Rechte Box sofort aktualisieren (Spieler hat Zeit zu lesen bevor Emoji ankommt)
    if (!isSlowmo) {
      this.setRightBox(displayWord, isCorrect);
    }

    const emoji = isSlowmo ? '⭐' : EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    const size  = 34;  // Kleinere Emojis

    this.objects.push({
      x:        this.W + size * 0.6,
      y:        this.groundY,
      size,
      isCorrect,
      isSlowmo,
      emoji,
      resolved: false,
      hitFlash: 0,
    });
  }

  // ── Collision ──
  checkCollisions() {
    const ch = this.charHeight();
    const cw = this.charWidth();
    const px1 = this.char.x - cw * 0.27;
    const px2 = this.char.x + cw * 0.27;
    const py1 = this.char.y - ch * 0.92;
    const py2 = this.char.y - 4;

    for (const obj of this.objects) {
      if (obj.resolved) continue;

      const r   = obj.size * 0.5;
      const ox1 = obj.x - r + 5;
      const ox2 = obj.x + r - 5;
      const oy1 = obj.y - obj.size + 5;
      const oy2 = obj.y;

      const hit = px2 > ox1 && px1 < ox2 && py2 > oy1 && py1 < oy2;

      if (hit) {
        obj.resolved = true;
        if (obj.isSlowmo) {
          this.activateSlowmo();
        } else if (obj.isCorrect) {
          // Richtig + Spieler hat NICHT gesprungen = gut (durchgelaufen)
          this.onCorrect();
        } else {
          // Falsch + Spieler hat NICHT gesprungen = schlecht
          this.onWrong(obj);
          obj.hitFlash = 10;
        }
      }

      // Objekt hat Spieler passiert ohne Kollision
      if (!obj.resolved && obj.x + r < px1 - 8) {
        obj.resolved = true;
        if (!obj.isSlowmo) {
          if (!obj.isCorrect) {
            // Falle erfolgreich übersprungen = richtige Reaktion
            this.onJumpedOver();
          } else {
            // Richtiges Wort verpasst (drübergesprungen) = Fehler
            this.onMissedCorrect();
          }
        }
      }
    }
    this.objects = this.objects.filter(o => o.x > -100 && (!o.resolved || o.hitFlash > 0));
  }

  onCorrect() {
    this.combo++;
    this.comboMax = Math.max(this.comboMax, this.combo);
    this.correctCount++;
    this.anchorHitCount++;
    const pts = 10 * this.comboMult();
    this.score += pts;
    this.speed = Math.min(this.capSp, this.baseSp + this.score / 500);
    if (this.lives < 3) { this.lives++; this.updateLivesUI(); }
    this.updateScoreUI();
    this.flashBox('left', true);
    if (this.combo > 0 && this.combo % 3 === 0) this.showComboFlash();
    if (this.anchorHitCount >= this.anchorLimit) this.nextPair();
  }

  onJumpedOver() {
    this.combo++;
    this.comboMax = Math.max(this.comboMax, this.combo);
    this.score += 5 * this.comboMult();
    this.updateScoreUI();
    this.flashBox('left', true);
  }

  onMissedCorrect() {
    // Drüber gesprungen obwohl es richtig war = Schaden
    this.combo = 0;
    this.errorCount++;
    this.lives = Math.max(0, this.lives - 1);
    this.updateLivesUI();
    this.speed = Math.max(this.baseSp, this.speed - 0.5);

    const key = this.currentPair.anchor + "||" + this.currentPair.correct;
    if (!this.seenErrors[key]) {
      this.seenErrors[key] = true;
      const err = {
        anchor:  this.currentPair.anchor,
        wrong:   "(gesprungen)",
        correct: this.currentPair.correct,
        bridge:  this.currentPair.eselsbruecke,
      };
      this.sessionErrors.push(err);
      this.showMissedFlash(err);
    }

    this.flashBox("right", false);
    this.updateScoreUI();
    if (this.lives <= 0) { this.dead = true; setTimeout(() => this.triggerGameOver(), 700); }
  }

  onWrong(obj) {
    this.combo = 0;
    this.errorCount++;
    this.lives = Math.max(0, this.lives - 1);
    this.updateLivesUI();
    this.speed = Math.max(this.baseSp, this.speed - 0.5);

    // Dedup: gleicher Fehler nur einmal aufzeichnen
    const key = `${this.currentPair.anchor}||${this.currentPair.correct}`;
    if (!this.seenErrors[key]) {
      this.seenErrors[key] = true;
      const err = {
        anchor:  this.currentPair.anchor,
        wrong:   this.rightBoxWord,
        correct: this.currentPair.correct,
        bridge:  this.currentPair.eselsbruecke,
      };
      this.sessionErrors.push(err);
      this.showErrorFlash(err);
    }

    this.flashBox('right', false);
    this.updateScoreUI();

    if (this.lives <= 0) {
      this.dead = true;
      setTimeout(() => this.triggerGameOver(), 700);
    }
  }

  activateSlowmo() {
    this.slowmo = true;
    this.slowmoTimer = 200;
    this.showSlowmoFlash();
  }

  // ── Flash ──
  showErrorFlash(err) {
    // Fehlermeldung direkt in der rechten Box – kein Overlay über dem Spielfeld
    const wordEl  = document.getElementById('box-right-word');
    const labelEl = document.getElementById('box-right-label');
    const hintEl  = document.getElementById('box-right-hint');
    if (!wordEl) return;

    const origWord  = wordEl.textContent;
    const origLabel = labelEl ? labelEl.textContent : '';
    const origHint  = hintEl  ? hintEl.textContent  : '';
    const origColor = wordEl.style.color;

    if (labelEl) labelEl.textContent = '💡 Merke:';
    wordEl.textContent = err.correct;
    wordEl.style.color = 'var(--green)';
    if (hintEl) {
      // Eselsbrücke ohne Emoji-Präfix, gekürzt auf Box-Breite
      const text = err.bridge.replace(/^[\p{Emoji}\s]+/u, '').slice(0, 52);
      hintEl.textContent = text + (err.bridge.length > 56 ? '…' : '');
    }

    setTimeout(() => {
      if (labelEl) labelEl.textContent = origLabel;
      wordEl.textContent = origWord;
      wordEl.style.color = origColor;
      if (hintEl) hintEl.textContent = origHint;
    }, 2400);
  }

  showMissedFlash(err) {
    // Feedback in linker Box: man haette stehen bleiben sollen
    const wordEl  = document.getElementById('box-left-word');
    const labelEl = document.getElementById('box-left-label');
    if (!wordEl) return;
    const origWord  = wordEl.textContent;
    const origLabel = labelEl ? labelEl.textContent : '';
    const origColor = wordEl.style.color;
    if (labelEl) labelEl.textContent = '💡 Stehen bleiben!';
    wordEl.style.color = 'var(--red)';
    setTimeout(() => {
      if (labelEl) labelEl.textContent = origLabel;
      wordEl.style.color = origColor;
    }, 2000);
  }

  showComboFlash() {
    const overlay = document.getElementById('flash-overlay');
    if (!overlay) return;
    const phrase = this.pickPhrase();
    const box = document.createElement('div');
    box.className = 'flash-combo';
    box.innerHTML = `<div class="flash-combo-text">🔥 ${this.combo}× COMBO!</div>
      ${phrase ? `<div class="flash-phrase">${phrase.fr}</div><div class="flash-phrase-de">${phrase.de}</div>` : ''}`;
    overlay.appendChild(box);
    setTimeout(() => box.remove(), 1800);
  }

  showSlowmoFlash() {
    const overlay = document.getElementById('flash-overlay');
    if (!overlay) return;
    const box = document.createElement('div');
    box.className = 'flash-combo';
    box.innerHTML = `<div class="flash-combo-text">⭐ RALENTI !</div><div class="flash-phrase">Zeitlupe aktiviert</div>`;
    overlay.appendChild(box);
    setTimeout(() => box.remove(), 1600);
  }

  pickPhrase() {
    const unlocked = PHRASES.filter(p => this.score >= p.score);
    if (!unlocked.length) return null;
    return unlocked[Math.floor(Math.random() * unlocked.length)];
  }

  charWidth()  { return [26, 36, 48][this.lives - 1] ?? 26; }
  charHeight() { return [42, 56, 70][this.lives - 1] ?? 42; }

  // ── Loop ──
  start() { this.raf = requestAnimationFrame(() => this.loop()); }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
    document.removeEventListener('keydown', this._onKey);
    this.canvas.removeEventListener('touchstart', this._onTouch);
    this.canvas.removeEventListener('mousedown', this._onTouch);
  }

  loop() {
    if (!this.dead) {
      if (!this.paused) this.update();
      this.draw();
      this.raf = requestAnimationFrame(() => this.loop());
    }
  }

  update() {
    const dt = this.slowmo ? 0.3 : 1.0;

    if (this.slowmo) { this.slowmoTimer--; if (this.slowmoTimer <= 0) this.slowmo = false; }

    // Niedrige Gravitation = flache Parabel = längere Luftzeit
    this.char.vy += 0.42 * dt;
    this.char.y  += this.char.vy * dt;
    if (this.char.y >= this.groundY) { this.char.y = this.groundY; this.char.vy = 0; this.char.onGround = true; }

    // Spawn
    this.spawnTimer++;
    const gap = this.spawnGap / (this.slowmo ? 0.32 : 1);
    if (this.spawnTimer >= gap) {
      this.spawnObject();
      this.spawnTimer = Math.floor(Math.random() * -20);
    }

    // Objekte bewegen
    const spd = this.speed * dt;
    for (const obj of this.objects) {
      obj.x -= spd;
      if (obj.hitFlash > 0) obj.hitFlash--;
    }
    this.objects = this.objects.filter(o => o.x > -100);
    this.checkCollisions();

    this.bgScroll = (this.bgScroll + spd * 0.38) % this.W;
    this.char.frameTick++;
    if (this.char.frameTick > 7) { this.char.frame = (this.char.frame + 1) % 4; this.char.frameTick = 0; }
  }

  // ── Draw ──
  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.W, this.H);
    this.drawBg();
    this.drawObjects();
    this.drawChar();
    if (this.slowmo) this.drawSlowmoOverlay();
    if (this.paused) this.drawPauseOverlay();
  }

  drawBg() {
    const ctx = this.ctx, W = this.W, H = this.H;
    const sky = ctx.createLinearGradient(0, 0, 0, this.groundY);
    sky.addColorStop(0, '#070e17'); sky.addColorStop(1, '#10202e');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    [[60,18],[150,35],[290,12],[430,28],[W-110,20],[W-250,46],[W/2,15],[W*.35,7],[W*.72,40]].forEach(([sx,sy]) => ctx.fillRect(sx,sy,1.5,1.5));
    this.drawEiffel(W*0.82, this.groundY);
    ctx.fillStyle='#0c1a28';
    this.drawBuildings(-this.bgScroll*0.55);
    this.drawBuildings(W-this.bgScroll*0.55);
    const g = ctx.createLinearGradient(0,this.groundY,0,H);
    g.addColorStop(0,'#1a2d48'); g.addColorStop(1,'#0a1220');
    ctx.fillStyle=g; ctx.fillRect(0,this.groundY,W,H-this.groundY);
    ctx.strokeStyle='rgba(240,192,96,0.26)'; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(0,this.groundY); ctx.lineTo(W,this.groundY); ctx.stroke();
  }

  drawEiffel(x,gY) {
    const ctx=this.ctx; ctx.save(); ctx.fillStyle='rgba(10,20,35,0.94)';
    const h=95;
    ctx.beginPath(); ctx.moveTo(x,gY); ctx.lineTo(x-30,gY-h*.38); ctx.lineTo(x-11,gY-h*.68); ctx.lineTo(x-5,gY-h); ctx.lineTo(x+5,gY-h); ctx.lineTo(x+11,gY-h*.68); ctx.lineTo(x+30,gY-h*.38); ctx.closePath(); ctx.fill();
    ctx.strokeStyle='rgba(10,20,35,0.94)'; ctx.lineWidth=2.5;
    ctx.beginPath(); ctx.moveTo(x,gY-h); ctx.lineTo(x,gY-h-20); ctx.stroke(); ctx.restore();
  }

  drawBuildings(ox) {
    const ctx=this.ctx,W=this.W,gY=this.groundY;
    [{r:.04,w:75,h:62},{r:.16,w:55,h:84},{r:.28,w:68,h:52},{r:.40,w:88,h:74},{r:.55,w:62,h:95},{r:.67,w:78,h:58},{r:.79,w:72,h:78},{r:.91,w:58,h:68}].forEach(b=>{
      const bx=b.r*W+ox; ctx.fillRect(bx,gY-b.h,b.w,b.h);
      ctx.fillStyle='rgba(240,192,96,0.16)';
      for(let wy=gY-b.h+10;wy<gY-8;wy+=14) for(let wx=bx+8;wx<bx+b.w-8;wx+=14) if((wx+wy)%17<9) ctx.fillRect(wx,wy,6,6);
      ctx.fillStyle='#0c1a28';
    });
  }

  drawObjects() {
    const ctx = this.ctx;
    for (const obj of this.objects) {
      if (obj.resolved && obj.hitFlash <= 0) continue;
      ctx.save();
      const cx = obj.x, cy = obj.y - obj.size * 0.5, r = obj.size * 0.5;
      if (obj.hitFlash > 0) {
        ctx.globalAlpha = obj.hitFlash / 10;
        ctx.strokeStyle = '#d63031'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx,cy,r+6,0,Math.PI*2); ctx.stroke();
        ctx.restore(); continue;
      }
      if (obj.isSlowmo) { ctx.shadowColor='#f0c060'; ctx.shadowBlur=18; }
      const grad = ctx.createRadialGradient(cx,cy-4,2,cx,cy,r);
      grad.addColorStop(0, obj.isSlowmo ? '#3a3010' : '#1e3250');
      grad.addColorStop(1, obj.isSlowmo ? '#252008' : '#0e1e30');
      ctx.fillStyle=grad; ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle = obj.isSlowmo ? 'rgba(240,192,96,0.9)' : 'rgba(240,192,96,0.2)';
      ctx.lineWidth=1.8; ctx.stroke();
      ctx.shadowBlur=0;
      ctx.font=`${r*1.05}px serif`; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(obj.emoji, cx, cy);
      ctx.restore();
    }
  }

  drawChar() {
    const ctx=this.ctx,cw=this.charWidth(),ch=this.charHeight(),x=this.char.x,y=this.char.y,sz=this.lives;
    const swing=this.char.onGround?Math.sin(this.char.frame*Math.PI/2)*7:0;
    ctx.fillStyle='rgba(0,0,0,.2)'; ctx.beginPath(); ctx.ellipse(x,y+2,cw*.48,5,0,0,Math.PI*2); ctx.fill();
    const bc=['#2980b9','#e67e22','#e74c3c'][Math.max(0,sz-1)];
    ctx.fillStyle='#1a2535';
    ctx.fillRect(x-cw*.22-3,y-ch*.38+swing,cw*.2,ch*.38);
    ctx.fillRect(x+cw*.02+3,y-ch*.38-swing,cw*.2,ch*.38);
    ctx.fillStyle=bc; this.rrect(ctx,x-cw*.38,y-ch*.72,cw*.76,ch*.5,6); ctx.fill();
    ctx.fillRect(x-cw*.52,y-ch*.62-swing*.4,cw*.15,ch*.26);
    ctx.fillRect(x+cw*.37,y-ch*.62+swing*.4,cw*.15,ch*.26);
    const hr=cw*.31; ctx.fillStyle='#f5d6a8'; ctx.beginPath(); ctx.arc(x,y-ch*.79,hr,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#1a2535'; ctx.beginPath(); ctx.arc(x-hr*.32,y-ch*.83,2.2,0,Math.PI*2); ctx.arc(x+hr*.32,y-ch*.83,2.2,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#1a2535'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(x,y-ch*.78,hr*.3,.2,Math.PI-.2); ctx.stroke();
    if(sz>=2){ctx.fillStyle='#c0392b';ctx.beginPath();ctx.ellipse(x,y-ch*.82-hr*.65,hr*.92,hr*.42,-.12,0,Math.PI*2);ctx.fill();ctx.fillStyle='#e74c3c';ctx.beginPath();ctx.arc(x+hr*.42,y-ch*.82-hr*.92,5,0,Math.PI*2);ctx.fill();}
    if(sz>=3){ctx.fillStyle='#2980b9';this.rrect(ctx,x-cw*.42,y-ch*.67,cw*.84,11,4);ctx.fill();ctx.fillStyle='#74b9ff';this.rrect(ctx,x+cw*.12,y-ch*.64,9,22,3);ctx.fill();}
  }

  drawSlowmoOverlay() {
    const ctx=this.ctx; ctx.fillStyle='rgba(240,192,96,.035)'; ctx.fillRect(0,0,this.W,this.H);
    ctx.font="700 12px 'Space Mono',monospace"; ctx.fillStyle='rgba(240,192,96,.4)';
    ctx.textAlign='right'; ctx.textBaseline='top'; ctx.fillText(`⭐ ${Math.ceil(this.slowmoTimer/60)}s`,this.W-10,4); ctx.textAlign='left';
  }

  drawPauseOverlay() {
    const ctx=this.ctx; ctx.fillStyle='rgba(8,16,26,.75)'; ctx.fillRect(0,0,this.W,this.H);
    ctx.font="700 26px 'Bebas Neue',sans-serif"; ctx.fillStyle='rgba(240,192,96,.9)';
    ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('PAUSE',this.W/2,this.H/2);
    ctx.font="500 13px 'Crimson Pro',serif"; ctx.fillStyle='rgba(240,192,96,.5)';
    ctx.fillText('Tippen oder Leertaste',this.W/2,this.H/2+24); ctx.textAlign='left';
  }

  rrect(ctx,x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();}

  triggerGameOver() {
    this.destroy();
    saveErrors(this.sessionErrors);
    showGameOver({ score:this.score, correctCount:this.correctCount, errorCount:this.errorCount, comboMax:this.comboMax, errors:this.sessionErrors });
  }
}
