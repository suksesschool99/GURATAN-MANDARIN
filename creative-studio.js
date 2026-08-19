/**
 * PAW PATROL CREATIVE STUDIO & FREE DRAWING CANVAS
 * Fitur menggambar bebas dengan kuas efek jejak paw, kuas pelangi, stempel karakter, dan simpan gambar.
 */

class CreativeStudioEngine {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = this.canvas.getContext('2d');
    this.isDrawing = false;
    this.brushMode = 'paw'; // 'calligraphy', 'rainbow', 'paw', 'bone', 'neon', 'stamp'
    this.brushColor = '#1E5AA8';
    this.brushSize = 12;
    this.selectedStamp = '🐾';
    this.rainbowHue = 0;
    this.points = [];

    this.setupCanvas();
    this.bindEvents();

    window.addEventListener('resize', () => this.setupCanvas());
  }

  setupCanvas() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width || this.canvas.width || 600;
    this.height = rect.height || this.canvas.height || 420;

    // Simpan gambar lama jika ada dan ukurannya valid
    let tempCanvas = null;
    if (this.canvas.width > 0 && this.canvas.height > 0) {
      try {
        tempCanvas = document.createElement('canvas');
        tempCanvas.width = this.canvas.width;
        tempCanvas.height = this.canvas.height;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.drawImage(this.canvas, 0, 0);
      } catch (e) {
        tempCanvas = null;
      }
    }

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(dpr, dpr);

    // Kembalikan isi atau buat background putih
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.fillRect(0, 0, this.width, this.height);
    
    if (tempCanvas) {
      try {
        this.ctx.drawImage(tempCanvas, 0, 0, this.width, this.height);
      } catch (e) {}
    }

    this.drawBackgroundWatermark();
  }

  drawBackgroundWatermark() {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = 'bold 16px "Fredoka", sans-serif';
    ctx.fillStyle = 'rgba(30, 90, 168, 0.08)';
    ctx.textAlign = 'right';
    ctx.fillText('PAW PATROL ADVENTURE STUDIO 🐾', this.width - 16, this.height - 16);
    ctx.restore();
  }

  bindEvents() {
    const start = (e) => {
      e.preventDefault();
      this.isDrawing = true;
      const pt = this.getPoint(e);
      this.points = [pt];

      if (this.brushMode === 'stamp') {
        this.drawStamp(pt.x, pt.y);
      } else {
        if (window.audioEngine) window.audioEngine.playStroke();
      }
    };

    const move = (e) => {
      if (!this.isDrawing) return;
      e.preventDefault();
      const pt = this.getPoint(e);

      if (this.brushMode === 'stamp') {
        // Pada mode stempel tidak drag continuous agar tidak tumpang tindih berlebihan
        return;
      }

      this.points.push(pt);
      this.drawSegment(this.points[this.points.length - 2], pt);
    };

    const end = (e) => {
      if (!this.isDrawing) return;
      e.preventDefault();
      this.isDrawing = false;
      this.points = [];
    };

    this.canvas.addEventListener('mousedown', start);
    this.canvas.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);

    this.canvas.addEventListener('touchstart', start, { passive: false });
    this.canvas.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end, { passive: false });
  }

  getPoint(e) {
    const rect = this.canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  drawSegment(p1, p2) {
    if (!p1 || !p2) return;
    const ctx = this.ctx;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (this.brushMode) {
      case 'rainbow':
        this.rainbowHue = (this.rainbowHue + 4) % 360;
        ctx.strokeStyle = `hsl(${this.rainbowHue}, 90%, 55%)`;
        ctx.lineWidth = this.brushSize * 1.2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        break;

      case 'neon':
        ctx.strokeStyle = this.brushColor;
        ctx.lineWidth = this.brushSize;
        ctx.shadowColor = this.brushColor;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        break;

      case 'paw':
        // Jejak kaki Paw Patrol sepanjang goresan
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        if (dist > 18 || this.points.length % 3 === 0) {
          ctx.font = `${this.brushSize * 1.8}px sans-serif`;
          ctx.fillStyle = this.brushColor;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🐾', p2.x, p2.y);
        }
        break;

      case 'bone':
        // Jejak tulang sepanjang goresan
        if (Math.hypot(p2.x - p1.x, p2.y - p1.y) > 22 || this.points.length % 4 === 0) {
          ctx.font = `${this.brushSize * 1.8}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🦴', p2.x, p2.y);
        }
        break;

      case 'calligraphy':
      default:
        ctx.strokeStyle = this.brushColor;
        ctx.lineWidth = this.brushSize;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        break;
    }

    ctx.restore();
  }

  drawStamp(x, y) {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = `${this.brushSize * 3.5}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.15)';
    ctx.shadowBlur = 6;
    ctx.fillText(this.selectedStamp, x, y);
    ctx.restore();

    if (window.audioEngine) window.audioEngine.playPupBark();
  }

  setBrushMode(mode) {
    this.brushMode = mode;
  }

  setStamp(stamp) {
    this.selectedStamp = stamp;
    this.brushMode = 'stamp';
  }

  setBrushColor(color) {
    this.brushColor = color;
  }

  setBrushSize(size) {
    this.brushSize = size;
  }

  clear() {
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.fillRect(0, 0, this.width, this.height);
    this.drawBackgroundWatermark();
    if (window.audioEngine) window.audioEngine.playClear();
  }

  saveAsImage(fileName = 'paw-patrol-karya-guratan.png') {
    const link = document.createElement('a');
    link.download = fileName;
    link.href = this.canvas.toDataURL('image/png');
    link.click();
    if (window.audioEngine) window.audioEngine.playSuccess();
  }
}

window.CreativeStudioEngine = CreativeStudioEngine;
