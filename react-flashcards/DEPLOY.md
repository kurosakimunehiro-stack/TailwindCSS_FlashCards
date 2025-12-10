# デプロイ手順

## 1. 環境変数の設定

`.env.production`ファイルを編集して、本番サーバーのURLを設定：
```
VITE_API_BASE=https://your-domain.com/api
```

## 2. フロントエンドのビルド

```bash
cd react-flashcards
npm run build
```

ビルド結果は`dist`フォルダに生成されます。

## 3. バックエンドのビルド

```bash
cd server
npm install --production
npm run build
```

ビルド結果は`server/dist`フォルダに生成されます。

## 4. サーバーへのアップロード

### アップロードするファイル：

**フロントエンド：**
- `dist/` フォルダ全体 → Webサーバーのドキュメントルート

**バックエンド：**
- `server/dist/` フォルダ
- `server/node_modules/` フォルダ
- `server/package.json`
- `server/data/` フォルダ（空でOK、自動作成されます）

## 5. サーバーでの起動

```bash
cd server
npm install --production
npm start
```

または、PM2を使用する場合：
```bash
npm install -g pm2
pm2 start dist/index.js --name flashcards-api
pm2 save
pm2 startup
```

## 6. Webサーバーの設定

### Nginx設定例：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # フロントエンド
    location / {
        root /var/www/flashcards/dist;
        try_files $uri $uri/ /index.html;
    }

    # バックエンドAPI
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 7. 動作確認

1. ブラウザで`https://your-domain.com`にアクセス
2. フラッシュカードが表示されることを確認
3. 「理解済み」ボタンをクリックして進捗が保存されることを確認

## トラブルシューティング

### API接続エラーの場合：
- `.env.production`のURLが正しいか確認
- サーバーでバックエンドが起動しているか確認：`pm2 status`
- CORSエラーの場合、`server/src/index.ts`のcors設定を確認

### データベースエラーの場合：
- `server/data/`フォルダの書き込み権限を確認
- サーバーで手動実行：`cd server && node dist/index.js`でエラーログを確認
