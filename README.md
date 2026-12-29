# Vivliostyle CLI で A5・縦書き・2段組の小説本・エッセイ本を作る

## Node.jsをインストール

Node.jsがインストールされていなかったら、インストール。

LTS版でよい。

[Node.js — Node.js®をダウンロードする](https://nodejs.org/ja/download)

上記リンク先のページ上段のインストール方法が分かりづらい人は、
ページ中段の
「アーキテクチャーで動作する
Windows 用のビルド済みのNode.js®も利用できます。」
で「Windows インストーラー (.msi)」をダウンロードして、インストールするのが手っ取り早い。

## Vivliostyle CLIをインストール

ターミナル（WindowsであればPowerShell）を開いて、以下を実行。

    npm install -g @vivliostyle/cli

途中で`npm warn deprecated …`がたくさん出てくることがあるが、あまり気にしなくていいはず。

インストールされたかどうかを確認。

    vivliostyle -v

以下のような感じで表示されたらOK

```
cli: 11.6.1
core: 2.47.2
```

## プロジェクト作成

任意のディレクトリ内で右クリック＞「ターミナルで開く」でPowershellを起動。

例えば「neko」というプロジェクトを作成する場合は

    vivliostyle create neko

とすると、プロジェクト新規作成のために「What's the title of your publication?」などと質問してくるので、下記のように入力または選択。

テンプレートを「**Basic (Japanese)**」、
テーマを文庫用テーマである「**theme-bunko**」を選択すること。

文庫用テーマについては
[themes/packages/@vivliostyle/theme-bunko at main · vivliostyle/themes](https://github.com/vivliostyle/themes/tree/main/packages/%40vivliostyle/theme-bunko)も参考に。

```
$ vivliostyle create neko
║
◇─ What's the title of your publication?
║  吾輩は猫である
║
◇─ What's the author name?
║  夏目漱石
║
◇─ What's the language?
║  Japanese
║
◇─ What's the project template?
║  Basic (Japanese)
║
◇─ Fetching a list of Vivliostyle themes...
║
◇─ What's the project theme?
║  @vivliostyle/theme-bunko
║
◇─ Should we install dependencies? (You can install them later.)
║  Yes
║
╙─ All configurations are set! Creating your project...

（中略）

SUCCESS Successfully created a project at neko

Next steps:
1. Navigate to neko
2. Create and edit Markdown files
3. Modify the entry field in vivliostyle.config.js
4. npm run preview to open a preview browser window
5. npm run build to generate the output file

For more information, visit https://docs.vivliostyle.org.

🖋 Happy writing!
```

nekoというディレクトリができているはず。

ターミナルを一度終了。

## 設定ファイルの準備・ディレクトリ・ファイル構成

このレポジトリのディレクトリ・ファイル群をダウンロードして（右上の「Code」＞「Download ZIP」からダウンロードして展開するか、git cloneする）、nekoディレクトリ内に上書きコピー。

主なディレクトリ・ファイル構成は以下のとおり。

neko<br>
├── **image**<br>
│　　├── cat001.jpg<br>
│　　├── cat002.jpg<br>
│　　├── cat003.jpg<br>
│　　└── cat004.jpg<br>
├── node_modules<br>
├── package-lock.json<br>
├── package.json<br>
├── **scripts**<br>
│　　└── **ruby.js**<br>
├── **styles**<br>
│　　├── blank.css<br>
│　　├── **colophon.css**<br>
│　　├── **cover.css**<br>
│　　├── **custom.css**<br>
│　　└── main.css<br>
├── **vivliostyle.config.js**<br>
└── **原稿**<br>
　　　├── 000a\_表紙.md<br>
　　　├── 000b\_はじめに.md<br>
　　　├── 001.md<br>
　　　├── 002.md<br>
　　　├── 098\_あとがき.md<br>
　　　└── 099\_奥付.md


## 原稿データ作成

「原稿」ディレクトリ内に、テキストエディタ（メモ帳など）でMarkdown（.md）ファイルを作成。

ファイル名は任意だが、vivliostyle.config.jsで指定するファイル名と同じにする。

※注意点：

- **１つの原稿ファイル**に**h1（#）見出しは１つだけ**。
- <u>**ルビを使う原稿には冒頭に`<script src="../../scripts/ruby.js"></script>`を書く**</u>。
- 画像は`![キャプション](../image/cat001.jpg){.top}` のように書く。
    - `{.top}`：ページ上段に配置。
    - `{.bottom}`：ページ下段に配置。
    - `{.page}`：ページに表示されるのは画像だけ。
    - `{.here}`：テキストの回り込みはせず、記入された場所に配置。
- 目次に表示させたくない見出しは、`# はじめに {#no-toc-はじめに .no-toc}`のようにする。


## vivliostyle.config.js を適宜修正

vivliostyle.config.js で適宜、原稿のMarkdown（.md）ファイルを指定する。

## ブラウザでプレビュー

プロジェクトディレクトリ内（「neko」ディレクトリ内）で右クリック＞「ターミナルで開く」で以下を実行。

    vivliostyle preview

## PDF出力

同じく以下を実行。

    vivliostyle build

## 細かい設定

- 親文字とルビとの距離は、ruby.js の `rt.style.setProperty('right', '-0.4em', 'important'); //親文字とルビの距離` で調整。
