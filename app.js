/**
 * PAW PATROL GURATAN HANZI - MAIN APP CONTROLLER
 * Menghubungkan seluruh modul, navigasi tab, penyimpanan bintang/progress,
 * sistem confetti perayaan, dan modal feedback.
 */

class PawPatrolApp {
  constructor() {
    this.currentCategory = 'all';
    this.currentStrokeIndex = 0;
    this.userStars = this.loadStars();
    this.strokeProgress = this.loadProgress();

    this.canvasEngine = null;
    this.creativeEngine = null;

    this.init();
  }

  // --- SAFE DATA GETTERS ---
  getStrokes() {
    return window.STROKES_DATA || (typeof STROKES_DATA !== 'undefined' ? STROKES_DATA : []);
  }

  getPups() {
    return window.PUP_PROFILES || (typeof PUP_PROFILES !== 'undefined' ? PUP_PROFILES : {});
  }

  getCharacters() {
    return window.CHARACTERS_DATA || (typeof CHARACTERS_DATA !== 'undefined' ? CHARACTERS_DATA : []);
  }

  getBadges() {
    return window.BADGES || (typeof BADGES !== 'undefined' ? BADGES : []);
  }

  init() {
    // 1. Inisialisasi Kanvas Utama
    const mainCanvas = document.getElementById('strokeCanvas');
    if (mainCanvas && typeof StrokeCanvasEngine !== 'undefined') {
      try {
        this.canvasEngine = new StrokeCanvasEngine(mainCanvas);
        this.canvasEngine.onEvaluationComplete = (res) => this.handleEvaluationResult(res);
      } catch (e) {
        console.warn("StrokeCanvasEngine init warning:", e);
      }
    }

    // 2. Inisialisasi Studio Kreatif
    const creativeCanvas = document.getElementById('creativeCanvas');
    if (creativeCanvas && typeof CreativeStudioEngine !== 'undefined') {
      try {
        this.creativeEngine = new CreativeStudioEngine(creativeCanvas);
      } catch (e) {
        console.warn("CreativeStudioEngine init warning:", e);
      }
    }

    // 3. Render UI Awal dengan isolasi error
    try { this.renderStrokeGrid(); } catch (e) { console.error("renderStrokeGrid error:", e); }
    try { this.renderTable32(); } catch (e) { console.error("renderTable32 error:", e); }
    try { this.renderCharacters(); } catch (e) { console.error("renderCharacters error:", e); }
    try { this.renderBadges(); } catch (e) { console.error("renderBadges error:", e); }
    try { this.updateStarCounterUI(); } catch (e) { console.error("updateStarCounterUI error:", e); }

    // 4. Muat Guratan Pertama (横 Héng)
    try { this.selectStroke(0); } catch (e) { console.error("selectStroke error:", e); }

    // 5. Bind Event Listener
    try { this.bindEvents(); } catch (e) { console.error("bindEvents error:", e); }
  }

  // --- STATE STORAGE ---
  loadStars() {
    try {
      return parseInt(localStorage.getItem('paw_guratan_stars') || '0', 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  saveStars(val) {
    try {
      this.userStars = val;
      localStorage.setItem('paw_guratan_stars', val.toString());
    } catch (e) {}
    this.updateStarCounterUI();
    this.checkBadgesUnlock();
  }

  loadProgress() {
    try {
      return JSON.parse(localStorage.getItem('paw_guratan_progress') || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  saveProgress(strokeId, stars) {
    try {
      const oldStars = this.strokeProgress[strokeId] || 0;
      if (stars > oldStars) {
        const diff = stars - oldStars;
        this.strokeProgress[strokeId] = stars;
        localStorage.setItem('paw_guratan_progress', JSON.stringify(this.strokeProgress));
        this.saveStars(this.userStars + diff);
        this.renderStrokeGrid(); // refresh badge bintang pada kartu
      }
    } catch (e) {}
  }

  updateStarCounterUI() {
    const el = document.getElementById('userStarCount');
    if (el) el.textContent = this.userStars;
  }

  // --- TAB NAVIGATION ---
  switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    document.querySelectorAll('.tab-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `section-${tabId}`);
    });

    if (window.audioEngine) {
      try { window.audioEngine.playClick(); } catch (e) {}
    }

    // Trigger canvas resize
    if (tabId === 'practice' && this.canvasEngine) {
      setTimeout(() => {
        try { this.canvasEngine.setupCanvasResolution(); this.canvasEngine.render(); } catch (e) {}
      }, 50);
    } else if (tabId === 'studio' && this.creativeEngine) {
      setTimeout(() => {
        try { this.creativeEngine.setupCanvas(); } catch (e) {}
      }, 50);
    }
  }

  // --- RENDER DAFTAR GURATAN SIDEBAR ---
  renderStrokeGrid() {
    const container = document.getElementById('sidebarStrokesGrid');
    if (!container) return;

    const allStrokes = this.getStrokes();
    if (!allStrokes || allStrokes.length === 0) return;

    const filtered = allStrokes.filter(s => {
      if (this.currentCategory === 'all') return true;
      return s.category === this.currentCategory;
    });

    const activeStroke = allStrokes[this.currentStrokeIndex];

    container.innerHTML = filtered.map(s => {
      const isActive = activeStroke && activeStroke.id === s.id;
      const starsEarned = this.strokeProgress[s.id] || 0;
      const starStr = starsEarned > 0 ? '⭐'.repeat(starsEarned) : '';

      return `
        <button class="stroke-card-btn ${isActive ? 'active' : ''}" data-id="${s.id}">
          <span class="btn-hanzi">${s.name}</span>
          <span class="btn-pinyin">${s.pinyin}</span>
          ${starStr ? `<span class="star-mini">${starStr}</span>` : ''}
        </button>
      `;
    }).join('');

    // Bind click pada kartu
    container.querySelectorAll('.stroke-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const idx = allStrokes.findIndex(s => s.id === id);
        if (idx !== -1) this.selectStroke(idx);
      });
    });
  }

  // --- PILIH GURATAN AKTIF ---
  selectStroke(index) {
    const allStrokes = this.getStrokes();
    const pups = this.getPups();
    if (!allStrokes || allStrokes.length === 0) return;

    this.currentStrokeIndex = Math.max(0, Math.min(index, allStrokes.length - 1));
    const stroke = allStrokes[this.currentStrokeIndex];
    if (!stroke) return;

    const pup = pups[stroke.pup] || pups.chase || { name: 'Chase', title: 'Kapten Polisi', color: '#1E5AA8' };

    // 1. Update Info Header Kanvas
    const hanziEl = document.getElementById('currentHanzi');
    const pinyinEl = document.getElementById('currentPinyin');
    const indoEl = document.getElementById('currentIndoName');
    const descEl = document.getElementById('currentStrokeDesc');
    const pupNameEl = document.getElementById('pupGuideName');
    const pupAvatarEl = document.getElementById('pupGuideAvatar');
    const pupTipsEl = document.getElementById('pupGuideTips');

    if (hanziEl) hanziEl.textContent = stroke.name;
    if (pinyinEl) pinyinEl.textContent = `${stroke.pinyin} (Goresan #${stroke.index})`;
    if (indoEl) indoEl.textContent = stroke.indoName;
    if (descEl) descEl.textContent = stroke.desc;

    if (pupNameEl) pupNameEl.textContent = `${pup.name} (${pup.title})`;
    if (pupAvatarEl) {
      pupAvatarEl.style.background = pup.color;
      pupAvatarEl.textContent = pup.name === 'Skye' ? '🚁' : pup.name === 'Marshall' ? '🚒' : pup.name === 'Rubble' ? '🚜' : '🚓';
    }
    if (pupTipsEl) pupTipsEl.textContent = stroke.tips;

    // 2. Update Contoh Karakter (Examples)
    const examplesContainer = document.getElementById('strokeExamplesChips');
    if (examplesContainer && stroke.examples) {
      examplesContainer.innerHTML = stroke.examples.map(ex => `
        <div class="char-chip" data-char="${ex.char}">
          <span class="chip-char">${ex.char}</span>
          <div class="chip-info">
            <div class="chip-pinyin">${ex.pinyin}</div>
            <div class="chip-meaning">${ex.meaning}</div>
          </div>
        </div>
      `).join('');

      examplesContainer.querySelectorAll('.char-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          const char = chip.dataset.char;
          if (window.audioEngine) {
            try { window.audioEngine.speakChinese(char); } catch (e) {}
          }
        });
      });
    }

    // 3. Load ke Kanvas Engine
    if (this.canvasEngine) {
      try {
        this.canvasEngine.loadStroke(stroke);
      } catch (e) {
        console.warn("loadStroke error:", e);
      }
    }

    // 4. Update status active di sidebar
    document.querySelectorAll('.stroke-card-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.id === stroke.id);
    });

    if (window.audioEngine) {
      try { window.audioEngine.playClick(); } catch (e) {}
    }
  }

  // --- RENDER TABEL 32 GURATAN (PDF REFERENCE) ---
  renderTable32() {
    const container = document.getElementById('table32Grid');
    if (!container) return;

    const allStrokes = this.getStrokes();
    const pups = this.getPups();
    if (!allStrokes || allStrokes.length === 0) return;

    container.innerHTML = allStrokes.map(s => {
      const pup = pups[s.pup] || pups.chase || { color: '#1E5AA8' };
      const starsEarned = this.strokeProgress[s.id] || 0;
      const starStr = starsEarned > 0 ? '⭐'.repeat(starsEarned) : 'Belum selesai';

      return `
        <div class="table-stroke-card card-${s.pup}">
          <div class="card-svg-preview">
            <svg viewBox="0 0 300 300">
              <path d="${s.path}" stroke="${pup.color || '#1E5AA8'}" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <div class="card-details">
            <span class="card-num">#${s.index} • ${s.category.toUpperCase()}</span>
            <h4>${s.name} <span class="card-pinyin">${s.pinyin}</span></h4>
            <div class="card-indo">${s.indoName}</div>
            <div class="card-ex-list">例: ${(s.examples || []).map(e => e.char).join(', ')}</div>
            <div style="font-size: 11px; margin-top: 4px; color:#F59E0B; font-weight:700;">${starStr}</div>
          </div>
          <button class="btn-card-practice" data-id="${s.id}">Latihan</button>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.btn-card-practice').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const idx = allStrokes.findIndex(s => s.id === id);
        if (idx !== -1) {
          this.switchTab('practice');
          this.selectStroke(idx);
        }
      });
    });
  }

  // --- RENDER KARAKTER LENGKAP ---
  renderCharacters() {
    const container = document.getElementById('charactersGrid');
    if (!container) return;

    const chars = this.getCharacters();
    if (!chars || chars.length === 0) return;

    container.innerHTML = chars.map(c => `
      <div class="char-full-card">
        <div class="char-big-glyph">${c.char}</div>
        <div class="char-stroke-step-count">${c.strokesCount} Goresan • ${c.pinyin}</div>
        <h4 style="font-size: 15px; color: #1E293B;">${c.meaning}</h4>
        <p style="font-size: 12px; color: #64748B;">${c.desc}</p>
        <button class="action-btn-3d btn-demo" style="width: 100%; justify-content: center; margin-top: 8px;" onclick="if(window.audioEngine) window.audioEngine.speakChinese('${c.char}')">
          🔊 Dengar Suara
        </button>
      </div>
    `).join('');
  }

  // --- RENDER TROFI & BADGES ---
  renderBadges() {
    const container = document.getElementById('badgesGrid');
    if (!container) return;

    const badges = this.getBadges();
    if (!badges || badges.length === 0) return;

    container.innerHTML = badges.map(b => {
      const isUnlocked = this.userStars >= b.minStars;
      return `
        <div class="badge-trophy-card ${isUnlocked ? 'unlocked' : 'locked'}">
          <div class="trophy-icon-big">${b.icon}</div>
          <h3 style="font-size: 18px; font-weight: 800; color: #1E3A8A;">${b.title}</h3>
          <p style="font-size: 13px; color: #64748B;">${b.desc}</p>
          <div style="font-weight: 800; font-size: 13px; color: ${isUnlocked ? '#059669' : '#DC2626'};">
            ${isUnlocked ? '✅ Berhasil Dibuka!' : `🔒 Butuh ${b.minStars} Bintang (Sekarang: ${this.userStars})`}
          </div>
        </div>
      `;
    }).join('');
  }

  checkBadgesUnlock() {
    this.renderBadges();
  }

  // --- EVALUATION & REWARD CELEBRATION ---
  handleEvaluationResult(result) {
    const current = this.getStrokes()[this.currentStrokeIndex];
    if (!current) return;

    this.saveProgress(current.id, result.stars);

    // Buka Modal Pop-up Feedback
    const modal = document.getElementById('rewardModal');
    const titleEl = document.getElementById('modalTitle');
    const feedbackEl = document.getElementById('modalFeedback');
    const starsContainer = document.getElementById('modalStars');

    if (titleEl) titleEl.textContent = result.title;
    if (feedbackEl) feedbackEl.textContent = result.feedback;

    if (starsContainer) {
      starsContainer.innerHTML = [1, 2, 3].map(i => `
        <span class="modal-star ${i <= result.stars ? 'active' : ''}">★</span>
      `).join('');
    }

    if (modal) modal.classList.add('show');

    // Audio & Confetti
    if (window.audioEngine) {
      if (result.stars >= 2) {
        window.audioEngine.playSuccess();
        setTimeout(() => window.audioEngine.playPupBark(), 400);
        this.launchConfetti();
      } else {
        window.audioEngine.playStar();
      }
      setTimeout(() => {
        window.audioEngine.speakIndo(result.title);
      }, 700);
    }
  }

  closeModal() {
    const modal = document.getElementById('rewardModal');
    if (modal) modal.classList.remove('show');
  }

  nextStroke() {
    this.closeModal();
    const strokes = this.getStrokes();
    if (strokes.length > 0) {
      if (this.currentStrokeIndex < strokes.length - 1) {
        this.selectStroke(this.currentStrokeIndex + 1);
      } else {
        this.selectStroke(0);
      }
    }
  }

  // --- CONFETTI PARTICLE SYSTEM ---
  launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#1E5AA8', '#E53935', '#F59E0B', '#EC4899', '#10B981', '#F97316', '#FCD34D'];
    const particles = [];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.7) * 18,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        life: 1
      });
    }

    let animId;
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let aliveCount = 0;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.45; // gravitasi
        p.rotation += p.vRot;
        p.life -= 0.015;

        if (p.life > 0) {
          aliveCount++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.life;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });

      if (aliveCount > 0) {
        animId = requestAnimationFrame(update);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    update();
  }

  // --- BIND ALL EVENT LISTENERS ---
  bindEvents() {
    // 1. Nav Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
    });

    // 2. Category Filters
    document.querySelectorAll('.cat-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.currentCategory = pill.dataset.cat;
        this.renderStrokeGrid();
      });
    });

    // 3. Audio & Speech Buttons
    const btnSpeak = document.getElementById('btnSpeakCurrent');
    if (btnSpeak) {
      btnSpeak.addEventListener('click', () => {
        const stroke = this.getStrokes()[this.currentStrokeIndex];
        if (stroke && window.audioEngine) {
          window.audioEngine.speakChinese(stroke.name);
          setTimeout(() => {
            window.audioEngine.speakIndo(stroke.indoName);
          }, 900);
        }
      });
    }

    const btnToggleSound = document.getElementById('btnToggleSound');
    if (btnToggleSound) {
      btnToggleSound.addEventListener('click', () => {
        const on = window.audioEngine.toggleSound();
        btnToggleSound.textContent = on ? '🔊' : '🔇';
      });
    }

    // 4. Canvas Actions
    const btnDemo = document.getElementById('btnPlayDemo');
    if (btnDemo) {
      btnDemo.addEventListener('click', () => {
        if (this.canvasEngine) this.canvasEngine.playDemo();
      });
    }

    const btnClear = document.getElementById('btnClearCanvas');
    if (btnClear) {
      btnClear.addEventListener('click', () => {
        if (this.canvasEngine) {
          this.canvasEngine.clearUserDrawing();
          if (window.audioEngine) window.audioEngine.playClear();
        }
      });
    }

    const btnToggleGuide = document.getElementById('btnToggleGuide');
    if (btnToggleGuide) {
      let showGuide = true;
      btnToggleGuide.addEventListener('click', () => {
        showGuide = !showGuide;
        this.canvasEngine.toggleGuide(showGuide);
        btnToggleGuide.textContent = showGuide ? '👁️ Panduan: On' : '🙈 Panduan: Off';
      });
    }

    const btnToggleGrid = document.getElementById('btnToggleGrid');
    if (btnToggleGrid) {
      let isMizige = true;
      btnToggleGrid.addEventListener('click', () => {
        isMizige = !isMizige;
        this.canvasEngine.setGridType(isMizige ? 'mizige' : 'tianzige');
        btnToggleGrid.textContent = isMizige ? '📐 Kotak: 米' : '📐 Kotak: 田';
      });
    }

    // 5. Color Swatches
    document.querySelectorAll('.color-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        const color = dot.dataset.color;
        if (this.canvasEngine) this.canvasEngine.setBrushColor(color);
      });
    });

    // 6. Modal Buttons
    const btnNext = document.getElementById('btnModalNext');
    if (btnNext) btnNext.addEventListener('click', () => this.nextStroke());

    const btnRetry = document.getElementById('btnModalRetry');
    if (btnRetry) {
      btnRetry.addEventListener('click', () => {
        this.closeModal();
        if (this.canvasEngine) this.canvasEngine.clearUserDrawing();
      });
    }

    // 7. Creative Studio Tool Buttons
    document.querySelectorAll('.studio-tool-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.studio-tool-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.mode;
        if (this.creativeEngine) this.creativeEngine.setBrushMode(mode);
      });
    });

    document.querySelectorAll('.stamp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.studio-tool-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const stamp = btn.dataset.stamp;
        if (this.creativeEngine) this.creativeEngine.setStamp(stamp);
      });
    });

    const btnSaveStudio = document.getElementById('btnSaveDrawing');
    if (btnSaveStudio) {
      btnSaveStudio.addEventListener('click', () => {
        if (this.creativeEngine) this.creativeEngine.saveAsImage();
      });
    }

    const btnClearStudio = document.getElementById('btnClearStudio');
    if (btnClearStudio) {
      btnClearStudio.addEventListener('click', () => {
        if (this.creativeEngine) this.creativeEngine.clear();
      });
    }

    // 8. Worksheet Print Action
    const btnPrintWs = document.getElementById('btnPrintWorksheet');
    if (btnPrintWs) {
      btnPrintWs.addEventListener('click', () => {
        const cat = document.getElementById('worksheetCatSelect')?.value || 'all';
        if (window.WorksheetGenerator) window.WorksheetGenerator.printWorksheet(cat);
      });
    }
  }
}

// Inisialisasi Aplikasi Aman
function startPawPatrolApp() {
  if (!window.app) {
    try {
      window.app = new PawPatrolApp();
    } catch (e) {
      console.error("Error initializing PawPatrolApp:", e);
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startPawPatrolApp);
} else {
  startPawPatrolApp();
}
