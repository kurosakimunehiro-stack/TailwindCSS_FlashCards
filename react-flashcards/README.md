# React フラッシュカード

React + TypeScript + TailwindCSS + SQLite(sql.js)で作成したフラッシュカード学習アプリ

## 機能

- フラッシュカードで効率的に学習
- カテゴリー別フィルタリング
- 学習進捗の管理
- 参照リンク（ノートブックアイコン）から公式ドキュメントへアクセス
- LocalStorageでデータ永続化

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動
npm run dev
```

## 初回起動時の注意

初回起動時、またはデータベース構造を変更した後は、ブラウザのLocalStorageをクリアしてください:

1. ブラウザの開発者ツールを開く（F12）
2. Application（またはストレージ）タブを選択
3. Local Storage → `http://localhost:5173` を選択
4. `flashcards-db` を削除
5. ページをリロード

## カードの追加方法

`src/db/queries.ts`の`addCard`関数を使用:

```typescript
addCard('カテゴリー名', '質問', '答え', '参照URL（オプション）');
```

## 技術スタック

- React 19
- TypeScript
- Vite
- TailwindCSS
- sql.js (SQLite for browser)
- lucide-react (アイコン)
