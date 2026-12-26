# lvcas0x1.github.io

GitHub のプロジェクトを並べる個人ページです。ビルドは不要で、ファイルを置くだけで動きます。

## プロジェクトを足す

`projects.js` の `PROJECTS` に1件書き足します。

```js
{
  name: "NewApp",
  type: "Mac apps",               // 絞り込みボタンの名前。新しい名前を書くとボタンも増える
  label: "Mac app",               // カードに出る種類
  description: "What it does, in one line.",
  icon: "camera",                 // camera, record, down, shield, keyboard, monitor, repo
  repo: "newapp",                 // GitHub のリポジトリ名
  download: "newapp/NewApp.dmg",  // 任意。S3 に置いたファイルのパス
  page: "https://example.com/",   // 任意。公開ページがある場合
},
```

## ラボを足す

`projects.js` の `LABS` に、artex-lab と同じ形でもう1件書きます。`flow` が図、`parts` が中身の一覧、`commands` が起動コマンドです。アイコンは上のものに加えて bot, wall, juice, gauge, globe, chart が使えます。

## ダウンロードを S3 に切り替える

1. DMG を `snip/Snip.dmg`、`recorder/Recorder.dmg`、`downloader/Downloader.dmg` というパスで置く。
2. `projects.js` の `downloadBase` に S3 か CloudFront の URL を書く。

`downloadBase` が空のあいだ、Download は GitHub の最新 Release を開きます。

## 公開する

`main` に push したあと、リポジトリの Settings > Pages で Source を「Deploy from a branch」、ブランチを `main`、フォルダを `/ (root)` にします。ワークフローのファイルは不要です。

## 手元で見る

```sh
python3 -m http.server 8000
```

## 使っているもの

- 書体: Poppins（SIL Open Font License、`fonts/OFL.txt`）
- アイコン: Lucide（ISC License）
- 草グラフ: ghchart.rshah.org の画像
