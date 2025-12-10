import express from 'express';
import cors from 'cors';
import db from './database.js';

const app = express();
const PORT = 3001;

// CORS設定 - 本番環境のドメインを許可
app.use(cors({
  origin: ['https://makejapan.jp', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// 全カード取得
app.get('/api/cards', (req, res) => {
  db.all('SELECT * FROM flashcards ORDER BY id', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// カード追加
app.post('/api/cards', (req, res) => {
  const { category, question, answer, reference_url } = req.body;
  db.run(
    'INSERT INTO flashcards (category, question, answer, reference_url) VALUES (?, ?, ?, ?)',
    [category, question, answer, reference_url || null],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID });
    }
  );
});

// マスター状態更新
app.patch('/api/cards/:id/mastered', (req, res) => {
  const { id } = req.params;
  const { mastered } = req.body;
  db.run('UPDATE flashcards SET mastered = ? WHERE id = ?', [mastered ? 1 : 0, id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true });
  });
});

// ノート更新
app.patch('/api/cards/:id/note', (req, res) => {
  const { id } = req.params;
  const { note } = req.body;
  db.run('UPDATE flashcards SET note = ? WHERE id = ?', [note || '', id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true });
  });
});

// カード削除
app.delete('/api/cards/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM flashcards WHERE id = ?', [id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true });
  });
});

// 全カードのマスター状態リセット
app.post('/api/cards/reset', (req, res) => {
  db.run('UPDATE flashcards SET mastered = 0', (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
