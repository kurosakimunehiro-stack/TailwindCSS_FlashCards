# Flashcards API Server

## セットアップ

```bash
cd server
npm install
```

## 開発環境で実行

```bash
npm run dev
```

サーバーは http://localhost:3001 で起動します。

## 本番ビルド

```bash
npm run build
npm start
```

## データベース

- SQLiteファイル: `server/data/flashcards.db`
- 初回起動時に自動作成されます

## API エンドポイント

- `GET /api/cards` - 全カード取得
- `POST /api/cards` - カード追加
- `PATCH /api/cards/:id/mastered` - マスター状態更新
- `DELETE /api/cards/:id` - カード削除
- `POST /api/cards/reset` - 全カードのマスター状態リセット
