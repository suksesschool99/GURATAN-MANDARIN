/**
 * PAW PATROL CANVAS TRACING & STROKE EVALUATION ENGINE
 * Menangani kanvas Tian Zi Ge / Mi Zi Ge, deteksi sentuhan/mouse,
 * animasi panduan goresan (demo), dan penilaian akurasi goresan cerdas.
 */

class StrokeCanvasEngine {
  constructor(canvasElement, options = {}) {
    this.canvas = canvasElement;
    this.ctx = this.canvas.getContext('2d');
    this.options = Object.assign({
      gridType: 'mizige', // 'tianzige' or 'mizige'
      brushColor: '#1E5AA8', // Chase Blue default
      brushSize: 14,
      showGuide: true,
      guideOpacity: 0.25,
      tolerance: 45 // radius toleransi jarak piksel
    }, options);

    this.currentStroke = null;
    this.isDrawing = false;
    this.drawnPoints = [];
    this.allUserStrokes = []; // riwayat goresan
    this.animatingDemo = false;
    this.demoAnimId = null;
    this.onEvaluationComplete = null;

    this.setupCanvasResolution();
    this.bindEvents();
    this.render();

    window.addEventListener('resize', () => {
      this.setupCanvasResolution();
      this.render();
    });
  }

  setupCanvasResolution() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width || 360;
    this.height = rect.height || 360;

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(dpr, dpr);
    this.scaleRatio = this.width / 300; // Standar referensi koordinat data 300x300
  }

  bindEvents() {
    const start = (e) => {
      e.preventDefault();
      if (this.animatingDemo) this.stopDemo();
      this.isDrawing = true;
      const pt = this.getCanvasPoint(e);
      this.drawnPoints = [pt];
      if (window.audioEngine) window.audioEngine.playStroke();
      this.render();
    };

    const move = (e) => {
      if (!this.isDrawing) return;
      e.preventDefault();
      const pt = this.getCanvasPoint(e);
      const lastPt = this.drawnPoints[this.drawnPoints.length - 1];
      
      // Filter titik yang terlalu berdekatan
      if (!lastPt || Math.hypot(pt.x - lastPt.x, pt.y - lastPt.y) > 3) {
        this.drawnPoints.push(pt);
        this.render();
      }
    };

    const end = (e) => {
      if (!this.isDrawing) return;
      e.preventDefault();
      this.isDrawing = false;
      if (this.drawnPoints.length > 3) {
        this.allUserStrokes.push([...this.drawnPoints]);
        this.evaluateCurrentDrawing();
      }
      this.render();
    };

    this.canvas.addEventListener('mousedown', start);
    this.canvas.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);

    this.canvas.addEventListener('touchstart', start, { passive: false });
    this.canvas.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end, { passive: false });
    window.addEventListener('touchcancel', end, { passive: false });
  }

  getCanvasPoint(e) {
    const rect = this.canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left),
      y: (clientY - rect.top)
    };
  }

  // Mengatur data guratan aktif
  loadStroke(strokeData) {
    this.stopDemo();
    this.currentStroke = strokeData;
    this.clearUserDrawing();
    this.render();
  }

  clearUserDrawing() {
    this.drawnPoints = [];
    this.allUserStrokes = [];
    this.render();
  }

  setBrushColor(color) {
    this.options.brushColor = color;
    this.render();
  }

  setGridType(type) {
    this.options.gridType = type;
    this.render();
  }

  toggleGuide(show) {
    this.options.showGuide = show;
    this.render();
  }

  // --- RENDERING KANVAS ---
  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // 1. Gambar Grid Tian Zi Ge / Mi Zi Ge
    this.drawGrid(ctx, w, h);

    // 2. Gambar Panduan Guratan (Template Path + Start/End markers)
    if (this.currentStroke && this.options.showGuide) {
      this.drawGuideStroke(ctx);
    }

    // 3. Gambar Goresan Pengguna
    this.drawUserStrokes(ctx);
  }

  drawGrid(ctx, w, h) {
    // Background Grid Kertas Latihan Putih Bersih
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    // Bingkai Luar Merah/Oranye Lembut
    ctx.strokeStyle = '#FCA5A5';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // Garis Bantu Dalam (Putus-putus)
    ctx.save();
    ctx.strokeStyle = '#FECACA';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);

    // Garis Tengah Horizontal & Vertikal (Tian Zi Ge)
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    // Garis Diagonal X (Mi Zi Ge)
    if (this.options.gridType === 'mizige') {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, h);
      ctx.moveTo(w, 0);
      ctx.lineTo(0, h);
      ctx.stroke();
    }

    ctx.restore();

    // Watermark Paw Patrol kecil di pojok kanan bawah
    ctx.save();
    ctx.font = 'bold 12px "Fredoka", "Nunito", sans-serif';
    ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
    ctx.textAlign = 'right';
    ctx.fillText('PAW PATROL GURATAN 🐾', w - 12, h - 12);
    ctx.restore();
  }

  drawGuideStroke(ctx) {
    if (!this.currentStroke) return;
    const s = this.scaleRatio;

    // Gambar Path Template
    ctx.save();
    ctx.strokeStyle = `rgba(100, 116, 139, ${this.options.guideOpacity})`;
    ctx.lineWidth = this.options.brushSize * 1.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const p = new Path2D(this.currentStroke.path);
    ctx.save();
    ctx.scale(s, s);
    ctx.stroke(p);
    ctx.restore();

    // Titik Awal (Start Point Marker - Paw Hijau)
    if (this.currentStroke.startPoint) {
      const sp = {
        x: this.currentStroke.startPoint.x * s,
        y: this.currentStroke.startPoint.y * s
      };
      
      // Lingkaran Hijau Berpendar
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 11, 0, Math.PI * 2);
      ctx.fillStyle = '#10B981';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Ikon Arah / Teks "1"
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🐾', sp.x, sp.y);
    }

    // Titik Akhir (End Point Marker - Merah)
    if (this.currentStroke.endPoint) {
      const ep = {
        x: this.currentStroke.endPoint.x * s,
        y: this.currentStroke.endPoint.y * s
      };
      ctx.beginPath();
      ctx.arc(ep.x, ep.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#EF4444';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.restore();
  }

  drawUserStrokes(ctx) {
    const renderStrokePath = (points, color) => {
      if (points.length < 2) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = this.options.brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      // Gambar kurva mulus melalui titik-titik kontrol
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      const last = points[points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
      ctx.restore();
    };

    // Render goresan sebelumnya
    this.allUserStrokes.forEach(st => renderStrokePath(st, this.options.brushColor));

    // Render goresan aktif yang sedang ditarik
    if (this.drawnPoints.length > 1) {
      renderStrokePath(this.drawnPoints, this.options.brushColor);
    }
  }

  // --- ANIMASI DEMO (CARA MENULIS) ---
  playDemo(onFinish) {
    if (!this.currentStroke) return;
    this.stopDemo();
    this.animatingDemo = true;
    this.clearUserDrawing();

    const s = this.scaleRatio;
    let svgPath = document.getElementById('svgHelperPath');
    if (!svgPath) {
      const helperSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      helperSvg.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden;pointer-events:none;';
      svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      helperSvg.appendChild(svgPath);
      document.body.appendChild(helperSvg);
    }
    svgPath.setAttribute('d', this.currentStroke.path);
    let totalLength = 100;
    try {
      totalLength = svgPath.getTotalLength() || 100;
    } catch(err) {
      totalLength = 100;
    }

    let startTime = null;
    const duration = 1600; // 1.6 detik animasi goresan

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const currentLength = totalLength * progress;

      // Ambil titik-titik path sepanjang progress
      const sampleCount = Math.floor(progress * 40) + 2;
      const demoPoints = [];
      for (let i = 0; i <= sampleCount; i++) {
        const len = (currentLength / sampleCount) * i;
        const pt = svgPath.getPointAtLength(len);
        demoPoints.push({ x: pt.x * s, y: pt.y * s });
      }

      this.drawnPoints = demoPoints;
      this.render();

      // Gambar kursor Paw animasi di ujung pena
      if (demoPoints.length > 0) {
        const tip = demoPoints[demoPoints.length - 1];
        this.ctx.save();
        this.ctx.font = '22px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('🐾', tip.x + 8, tip.y - 8);
        this.ctx.restore();
      }

      if (progress < 1 && this.animatingDemo) {
        this.demoAnimId = requestAnimationFrame(animate);
      } else {
        this.animatingDemo = false;
        if (onFinish) onFinish();
      }
    };

    if (window.audioEngine) window.audioEngine.playPupBark();
    this.demoAnimId = requestAnimationFrame(animate);
  }

  stopDemo() {
    this.animatingDemo = false;
    if (this.demoAnimId) {
      cancelAnimationFrame(this.demoAnimId);
      this.demoAnimId = null;
    }
  }

  // --- EVALUASI AKURASI GORESAN ---
  evaluateCurrentDrawing() {
    if (!this.currentStroke || this.allUserStrokes.length === 0) return;
    const userPts = this.allUserStrokes[this.allUserStrokes.length - 1];
    if (userPts.length < 3) return;

    const s = this.scaleRatio;
    const waypoints = this.currentStroke.waypoints || [];
    if (waypoints.length === 0) return;

    const startTarget = { x: this.currentStroke.startPoint.x * s, y: this.currentStroke.startPoint.y * s };
    const endTarget = { x: this.currentStroke.endPoint.x * s, y: this.currentStroke.endPoint.y * s };

    const userStart = userPts[0];
    const userEnd = userPts[userPts.length - 1];

    // 1. Cek Titik Mulai (Start Distance)
    const startDist = Math.hypot(userStart.x - startTarget.x, userStart.y - startTarget.y);
    const startValid = startDist < (this.options.tolerance * 1.5);

    // 2. Cek Titik Akhir (End Distance)
    const endDist = Math.hypot(userEnd.x - endTarget.x, userEnd.y - endTarget.y);
    const endValid = endDist < (this.options.tolerance * 1.8);

    // 3. Cek Jalur & Urutan Waypoints
    let matchedWaypoints = 0;
    let lastFoundIdx = -1;

    waypoints.forEach((wp) => {
      const targetPt = { x: wp.x * s, y: wp.y * s };
      // Cari apakah ada titik user yang dekat dengan waypoint ini
      const found = userPts.some((up, uIdx) => {
        const d = Math.hypot(up.x - targetPt.x, up.y - targetPt.y);
        if (d < this.options.tolerance && uIdx > lastFoundIdx) {
          lastFoundIdx = uIdx;
          return true;
        }
        return false;
      });
      if (found) matchedWaypoints++;
    });

    const waypointsRatio = matchedWaypoints / waypoints.length;

    // Hitung Skor Akhir (0 - 100)
    let score = Math.round(waypointsRatio * 70);
    if (startValid) score += 15;
    if (endValid) score += 15;

    // Tentukan Bintang (1 - 3)
    let stars = 1;
    let feedback = "Bagus! Terus berlatih agar semakin rapi!";
    let title = "Kerja Bagus!";

    if (score >= 75) {
      stars = 3;
      title = "Pawsome! Sempurna!";
      feedback = "Luar biasa! Goresanmu sangat tepat dan indah!";
    } else if (score >= 50) {
      stars = 2;
      title = "Hebat! Hampir Sempurna!";
      feedback = "Bagus sekali! Perhatikan titik awal dan arah tarikan garisnya ya!";
    }

    const result = {
      score,
      stars,
      title,
      feedback,
      strokeId: this.currentStroke.id
    };

    if (typeof this.onEvaluationComplete === 'function') {
      this.onEvaluationComplete(result);
    }

    return result;
  }
}

window.StrokeCanvasEngine = StrokeCanvasEngine;
