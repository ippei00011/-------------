# 日本人サッカー選手得点速報サイト

ヨーロッパ主要リーグで活躍する日本人サッカー選手の得点をリアルタイムで追跡するWebアプリケーションです。

## 機能

- **リアルタイム得点追跡**: 日本人選手の得点を即座に表示
- **プッシュ通知**: 得点時にブラウザ通知でお知らせ
- **試合状況表示**: 現在進行中の試合と日本人選手の出場状況
- **選手一覧**: 追跡中の日本人選手の詳細情報
- **レスポンシブデザイン**: モバイル・タブレット・デスクトップ対応
- **オフライン対応**: サービスワーカーによるキャッシュ機能

## 追跡対象選手

- 久保建英 (レアル・ソシエダ - ラ・リーガ)
- 三笘薫 (ブライトン - プレミアリーグ)
- 鎌田大地 (ラツィオ - セリエA)
- 遠藤航 (リヴァプール - プレミアリーグ)
- 冨安健洋 (アーセナル - プレミアリーグ)
- 吉田麻也 (フルハム - プレミアリーグ)
- 南野拓実 (ASモナコ - リーグ・アン)
- 浅野拓磨 (ボーフム - ブンデスリーガ)
- 伊東純也 (スタッド・ランス - リーグ・アン)
- 古橋亨梧 (セルティック - スコティッシュ・プレミアシップ)

## 使用方法

1. ブラウザでindex.htmlを開く
2. 「通知を有効にする」ボタンをクリックして通知を許可
3. 自動的にデータが更新され、得点情報が表示されます
4. 「データ更新」ボタンで手動更新も可能

## API設定

実際のサッカーデータを取得するには、以下のAPIサービスを利用できます：

### Football-Data.org API
1. [Football-Data.org](https://www.football-data.org/)でアカウント作成
2. APIキーを取得
3. `script.js`の`apiKey`変数にキーを設定

```javascript
this.apiKey = 'YOUR_ACTUAL_API_KEY_HERE';
```

### 代替APIオプション
- RapidAPI Football API
- SportMonks API
- API-Sports Football API

## 技術仕様

- **フロントエンド**: HTML5, CSS3, Vanilla JavaScript
- **スタイリング**: CSS Grid, Flexbox, CSS Animations
- **フォント**: Noto Sans JP (Google Fonts)
- **アイコン**: Font Awesome 6
- **PWA機能**: Service Worker対応
- **通知**: Web Notifications API

## ファイル構成

```
├── index.html          # メインHTMLファイル
├── styles.css          # スタイルシート
├── script.js           # メインJavaScript
├── sw.js              # サービスワーカー
└── README.md          # このファイル
```

## カスタマイズ

### 選手の追加・変更
`script.js`の`getJapanesePlayers()`メソッドで選手リストを編集できます。

### デザインの変更
`styles.css`でカラーテーマやレイアウトをカスタマイズできます。

### 更新間隔の変更
`script.js`の`startAutoUpdate()`メソッドで自動更新間隔を変更できます（デフォルト: 30秒）。

## ブラウザ対応

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 注意事項

- 現在はデモデータを使用しています
- 実際のAPIを使用する場合は、APIキーの設定が必要です
- 通知機能を使用するにはHTTPS環境が推奨されます
- 一部のAPIには利用制限があります

## ライセンス

MIT License - 自由に使用・改変・配布可能です。
