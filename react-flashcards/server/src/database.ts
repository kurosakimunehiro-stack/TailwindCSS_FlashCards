import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync, existsSync } from 'fs';
import { initialCards } from './initialData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dataDir = join(__dirname, '../data');
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

const dbPath = join(dataDir, 'flashcards.db');
const db = new sqlite3.Database(dbPath);

// テーブル作成
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS flashcards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      reference_url TEXT,
      note TEXT DEFAULT '',
      mastered INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // noteフィールドを既存のテーブルに追加（存在しない場合）
  db.run(`ALTER TABLE flashcards ADD COLUMN note TEXT DEFAULT ''`, (err) => {
    // カラムが既に存在する場合はエラーを無視
  });

  // 初期データ挿入（テーブルが空の場合のみ）
  db.get('SELECT COUNT(*) as count FROM flashcards', (err, row: any) => {
    if (row && row.count === 0) {
      const stmt = db.prepare('INSERT INTO flashcards (category, question, answer, reference_url) VALUES (?, ?, ?, ?)');
      for (const card of initialCards) {
        stmt.run(card);
      }
      stmt.finalize();
    }
  });
});

export default db;
