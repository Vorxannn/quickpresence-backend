// index.js – QuickPresence SMK full backend
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const QRCode = require('qrcode');
const PDFDocument = require('pdfkit');

const app = express();
app.use(cors({ origin: 'http://localhost:3001' }));
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'absensi_smk'
});
db.connect(err => {
  if (err) {
    console.error('❌ MySQL error:', err);
    return;
  }
  console.log('✅ MySQL connected');
});

// 1. GET semua siswa
app.get('/siswa', (req, res) => {
  db.query('SELECT * FROM siswa', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// 2. POST tambah siswa
app.post('/siswa', (req, res) => {
  const { nis, nama, kelas, no_hp } = req.body;
  db.query(
    'INSERT INTO siswa (nis, nama, kelas, no_hp) VALUES (?, ?, ?, ?)',
    [nis, nama, kelas, no_hp],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, ...req.body });
    }
  );
});

// 3. GET QR PNG
app.get('/qr/:nis', async (req, res) => {
  const { nis } = req.params;
  const url = `http://localhost:3001/scan?nis=${nis}`;
  try {
    const qr = await QRCode.toBuffer(url, { type: 'png', width: 300 });
    res.set('Content-Type', 'image/png');
    res.send(qr);
  } catch (err) {
    res.status(500).send('Gagal generate QR');
  }
});

// 4. POST absen via scan
app.post('/absen', (req, res) => {
  const { nis } = req.body;
  const sql = `
    INSERT INTO absensi (siswa_id, waktu)
    VALUES ((SELECT id FROM siswa WHERE nis = ?), NOW())
  `;
  db.query(sql, [nis], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Absen berhasil' });
  });
});

// 5. GET rekap PDF
app.get('/rekap', (req, res) => {
  const sql = `
    SELECT s.nis, s.nama, s.kelas, a.waktu
    FROM absensi a
    JOIN siswa s ON a.siswa_id = s.id
    ORDER BY a.waktu DESC
  `;
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).send(err);

    const doc = new PDFDocument();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="rekap-absensi.pdf"');

    doc.fontSize(18).text('Rekap Absensi SMK', 50, 50);
    doc.moveDown();
    rows.forEach(r => {
      doc.fontSize(12).text(
        `${r.nis} | ${r.nama} | ${r.kelas} | ${r.waktu.toLocaleString('id-ID')}`,
        50
      );
    });
    doc.end();
    doc.pipe(res);
  });
});

// ===== START SERVER =====
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));