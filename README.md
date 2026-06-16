# 株式会社シムラン｜公式サイト

京都を拠点に「ホテル清掃」「インド料理」「厨房ダクト清掃」の3事業を展開する株式会社シムランの公式サイト。

## サイト構成（クリーンURL）

各ページはフォルダ＋ `index.html` 構成なので、公開URLに `.html` は付きません。

| URL | 内容 | ファイル |
|---|---|---|
| `/`               | ホーム（会社全体・3事業・取引先・会社概要） | `index.html` |
| `/hotel-cleaning/`| 事業1：ホテル清掃・客室清掃（取引ホテル一覧） | `hotel-cleaning/index.html` |
| `/restaurant/`    | 事業2：インド料理 Delhi | `restaurant/index.html` |
| `/duct-cleaning/` | 事業3：厨房ダクト清掃 | `duct-cleaning/index.html` |
| `/contact/`       | お問い合わせ | `contact/index.html` |

共通ファイル（ルート直下）：
- `styles.css` / `v2.css` / `v3.css` — スタイル（v3 = 3D・奥行き・ページ遷移）
- `site.js` / `v2.js` / `v3.js` — スクリプト（ナビ・フォーム・3D・「飛び込む」ページ遷移）

リンクはすべて相対パス。`username.github.io/SIMRAN/` のようなサブパス公開でもそのまま動きます。

## 写真について

- ホテル客室・インド料理・厨房の写真は Unsplash（商用利用可・クレジット不要）を使用。
- レストランの一部はシムラン既存サイトの写真を使用。
- 自社撮影や Higgsfield で作った写真・動画に差し替える場合は、各 `index.html` の該当 `<img src>` を置き換えてください。

## GitHub Pages で公開する手順

1. このフォルダ内のファイル・フォルダを **階層を保ったまま** リポジトリにアップロード。
2. Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `(root)` に設定して Save。
3. 数十秒後、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます。

独自ドメイン（simran.co.jp）も Settings → Pages の Custom domain から設定できます。
