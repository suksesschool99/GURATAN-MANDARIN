/**
 * PAW PATROL PRINTABLE WORKSHEET GENERATOR
 * Menghasilkan lembar kerja cetak A4 Tian Zi Ge / Mi Zi Ge untuk latihan menulis offline
 */

class WorksheetGenerator {
  static generateWorksheetHtml(category = 'all', options = {}) {
    const strokes = category === 'all' 
      ? window.STROKES_DATA 
      : window.STROKES_DATA.filter(s => s.category === category);

    const title = options.title || "LEMBAR KERJA LATIHAN MENULIS GURATAN HANZI (汉字笔画)";
    const studentName = options.studentName || "........................";
    const dateStr = options.date || new Date().toLocaleDateString('id-ID');

    let rowsHtml = '';
    strokes.forEach((stroke, idx) => {
      const pup = window.PUP_PROFILES[stroke.pup] || window.PUP_PROFILES.chase;
      
      // Buat 8 kotak latihan per baris:
      // Kotak 1: Contoh tebal + Pinyin & Nama
      // Kotak 2-3: Garis panduan putus-putus untuk ditebalkan (tracing)
      // Kotak 4-8: Kotak kosong Tian Zi Ge untuk latihan mandiri
      
      let boxesHtml = '';
      
      // Kotak 1: Huruf Contoh
      boxesHtml += `
        <div class="ws-box ws-example-box">
          <svg viewBox="0 0 300 300" class="ws-stroke-svg">
            <path d="${stroke.path}" stroke="#1E5AA8" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <div class="ws-grid-cross"></div>
        </div>
      `;

      // Kotak 2 & 3: Panduan Trace (Faint dotted)
      for (let i = 0; i < 2; i++) {
        boxesHtml += `
          <div class="ws-box ws-trace-box">
            <svg viewBox="0 0 300 300" class="ws-stroke-svg">
              <path d="${stroke.path}" stroke="#CBD5E1" stroke-width="20" stroke-dasharray="6,6" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <div class="ws-start-dot" style="left: ${(stroke.startPoint.x/300)*100}%; top: ${(stroke.startPoint.y/300)*100}%;"></div>
            <div class="ws-grid-cross"></div>
          </div>
        `;
      }

      // Kotak 4 s/d 7: Kotak Mandiri
      for (let i = 0; i < 5; i++) {
        boxesHtml += `
          <div class="ws-box ws-blank-box">
            <div class="ws-grid-cross"></div>
          </div>
        `;
      }

      rowsHtml += `
        <div class="ws-row">
          <div class="ws-stroke-meta">
            <div class="ws-num">${idx + 1}</div>
            <div class="ws-name">${stroke.name}</div>
            <div class="ws-pinyin">${stroke.pinyin}</div>
            <div class="ws-indo">${stroke.indoName}</div>
            <div class="ws-examples">例: ${stroke.examples.map(e => e.char).join(' ')}</div>
          </div>
          <div class="ws-boxes-container">
            ${boxesHtml}
          </div>
        </div>
      `;
    });

    return `
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>Lembar Kerja Guratan PAW Patrol</title>
        <style>
          @page {
            size: A4 portrait;
            margin: 10mm;
          }
          body {
            font-family: 'Segoe UI', Arial, sans-serif;
            margin: 0;
            padding: 10px;
            color: #1E293B;
            background: #FFF;
          }
          .ws-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 3px solid #1E5AA8;
            padding-bottom: 8px;
            margin-bottom: 12px;
          }
          .ws-title-group h1 {
            margin: 0;
            font-size: 16pt;
            color: #1E5AA8;
            letter-spacing: 0.5px;
          }
          .ws-title-group p {
            margin: 2px 0 0 0;
            font-size: 9pt;
            color: #64748B;
          }
          .ws-student-info {
            display: flex;
            gap: 20px;
            font-size: 10pt;
            font-weight: 600;
          }
          .ws-row {
            display: flex;
            align-items: center;
            margin-bottom: 8px;
            page-break-inside: avoid;
            border-bottom: 1px dashed #E2E8F0;
            padding-bottom: 6px;
          }
          .ws-stroke-meta {
            width: 140px;
            flex-shrink: 0;
            padding-right: 8px;
            border-right: 2px solid #E2E8F0;
          }
          .ws-num {
            display: inline-block;
            background: #1E5AA8;
            color: #FFF;
            font-size: 8pt;
            font-weight: bold;
            padding: 1px 5px;
            border-radius: 4px;
          }
          .ws-name {
            font-size: 16pt;
            font-weight: bold;
            color: #0F172A;
            display: inline-block;
            margin-left: 4px;
          }
          .ws-pinyin {
            font-size: 9pt;
            color: #D97706;
            font-weight: 600;
          }
          .ws-indo {
            font-size: 7.5pt;
            color: #475569;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .ws-examples {
            font-size: 8pt;
            color: #059669;
            font-weight: bold;
          }
          .ws-boxes-container {
            display: flex;
            gap: 6px;
            margin-left: 10px;
            flex-grow: 1;
          }
          .ws-box {
            width: 52px;
            height: 52px;
            border: 1.5px solid #EF4444;
            position: relative;
            background: #FFF;
            box-sizing: border-box;
          }
          .ws-example-box {
            border-width: 2px;
            border-color: #1E5AA8;
            background: #F8FAFC;
          }
          .ws-grid-cross {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            pointer-events: none;
          }
          .ws-grid-cross::before {
            content: '';
            position: absolute;
            top: 50%; left: 0; right: 0;
            border-top: 1px dashed #FCA5A5;
          }
          .ws-grid-cross::after {
            content: '';
            position: absolute;
            left: 50%; top: 0; bottom: 0;
            border-left: 1px dashed #FCA5A5;
          }
          .ws-stroke-svg {
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            z-index: 2;
          }
          .ws-start-dot {
            position: absolute;
            width: 6px; height: 6px;
            border-radius: 50%;
            background: #10B981;
            transform: translate(-50%, -50%);
            z-index: 3;
          }
          .ws-footer {
            margin-top: 15px;
            text-align: center;
            font-size: 8pt;
            color: #94A3B8;
            border-top: 1px solid #E2E8F0;
            padding-top: 5px;
          }
          @media print {
            .no-print { display: none !important; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="background:#FEF3C7; padding:10px; border-radius:8px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;">
          <div><strong>🐾 Siap Cetak Lembar Kerja PAW Patrol!</strong> Gunakan tombol di samping untuk mencetak di kertas A4.</div>
          <button onclick="window.print()" style="background:#1E5AA8; color:#FFF; border:none; padding:8px 18px; border-radius:6px; font-weight:bold; cursor:pointer;">🖨️ Cetak Sekarang</button>
        </div>

        <div class="ws-header">
          <div class="ws-title-group">
            <h1>🐾 PAW PATROL: LEMBAR LATIHAN GURATAN HANZI</h1>
            <p>Berdasarkan Standar 32 Guratan Dasar & Majemuk (汉字笔画名称表)</p>
          </div>
          <div class="ws-student-info">
            <div>Nama: ${studentName}</div>
            <div>Tanggal: ${dateStr}</div>
            <div>Nilai: ⭐⭐⭐</div>
          </div>
        </div>

        <div class="ws-content">
          ${rowsHtml}
        </div>

        <div class="ws-footer">
          PAW Patrol Stroke Practice Sheet • "Tidak ada goresan yang terlalu sulit, tidak ada kadet yang terlalu kecil!" 🐾
        </div>
      </body>
      </html>
    `;
  }

  static printWorksheet(category = 'all') {
    const html = this.generateWorksheetHtml(category);
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
      win.focus();
    }
  }
}

window.WorksheetGenerator = WorksheetGenerator;
