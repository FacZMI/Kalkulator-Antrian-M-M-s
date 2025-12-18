const express = require('express');
const app = express();
const path = require('path');
const ejsLayouts = require('express-ejs-layouts');

// ================== SETUP ==================
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(ejsLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ================== MEMORY HISTORY ==================
let histories = [];

// ================== FUNGSI HITUNG ANTRIAN ==================
function hitungAntrian(lambda, mu, s) {
  const rho = lambda / (s * mu);
  if (rho >= 1) {
    return { error: 'Sistem tidak stabil (ρ ≥ 1)' };
  }

  const L = lambda / (s * mu - lambda);
  const Lq = L - rho;
  const W = L / lambda;
  const Wq = Lq / lambda;

  // Probabilitas jumlah pelanggan dalam sistem
  let pn = [];
  let maxN = 10;
  for (let n = 0; n <= maxN; n++) {
    let p = Math.pow(rho, n) * (1 - rho);
    pn.push(p);
  }

  // AI sederhana (rule-based)
  let recommendation = 'Jumlah server sudah mencukupi.';
  if (rho > 0.8) {
    recommendation = 'Antrian padat. Disarankan menambah jumlah server.';
  }

  return { rho, L, Lq, W, Wq, pn, recommendation };
}

// ================== ROUTES ==================

// HOME
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

// INPUT
app.get('/input', (req, res) => {
  res.render('input', { title: 'Input' });
});

// RESULT
app.post('/result', async (req, res) => {
  try {
    const lambda = parseFloat(req.body.lambda);
    const mu = parseFloat(req.body.mu);
    const s = parseInt(req.body.servers);

    const result = hitungAntrian(lambda, mu, s);
    if (result.error) {
      return res.send(result.error);
    }

    // SIMPAN HISTORY (ASYNC)
    await new Promise(resolve => {
      histories.push({
        lambda,
        mu,
        s,
        rho: result.rho,
        L: result.L,
        Lq: result.Lq,
        W: result.W,
        Wq: result.Wq,
        recommendation: result.recommendation,
        waktu: new Date().toLocaleString()
      });
      resolve();
    });

    res.render('result', {
      title: 'Result',
      ...result
    });

  } catch (err) {
    res.send('Terjadi kesalahan perhitungan');
  }
});

// HISTORY
app.get('/history', async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 50)); // simulasi async
  res.render('history', {
    title: 'History',
    histories
  });
});

// KETERANGAN RUMUS
app.get('/keterangan', (req, res) => {
  res.render('keterangan', { title: 'Keterangan Rumus' });
});

// ================== SERVER ==================
app.listen(3000, () => {
  console.log('🔥 Server running at http://localhost:3000');
});