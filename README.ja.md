# ブログ記事を動画にするオープンソースの Claude Code スキル(HyperFrames 使用)

[English](README.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Deutsch](README.de.md) · **日本語**

ブログ記事を動画に変換する、オープンソースの Claude Code スキルです。URL または Markdown ファイルから記事を読み込み、動画に出てくる引用と数字が記事にあるかを確認し、HyperFrames で MP4 を作成します。無料で使えて、ライセンスは MIT です。

![うるう年の記事から作った動画。タイトル、重要な数字、リスト、引用が順に表示される](docs/example.gif)

このリポジトリの[サンプル記事](skills/blog-to-video/examples/leap-years)を、このスキルで動画にしたものです。

## はじめかた

1. スキルをインストールします。

   ```bash
   npx skills add PalmerFly/hyperframes-blog-to-video-skill
   ```

   Claude Code の中からもインストールできます。

   ```
   /plugin marketplace add PalmerFly/hyperframes-blog-to-video-skill
   /plugin install blog-to-video@hyperframes-blog-to-video-skill
   ```

2. Node 22 以上と `ffmpeg` を用意します。
3. Claude Code に頼みます。

   ```
   このブログ記事を動画にして: https://example.com/my-post
   ```

Claude が台本を書き、あなたが承認すると動画ができます。

## 作れるもの

- **LinkedIn や X 向けの要約:** 記事の要点を1分以内で伝えます。
- **ショート、リール、TikTok 向けの縦型動画:** 同じ記事を 9:16 で作れます。
- **記事に載せる動画:** 読むより見たい人のために。
- **ニュースレターや製品のお知らせ:** Markdown の文章なら何でも使えます。

## しくみ

1. **読む。** メニューや広告を除き、記事の文章と画像を保存します。
2. **書く。** Claude が記事の内容だけを使って、5〜9個のシーンを作ります。
3. **確認する。** 引用が原文どおりでない場合や、数字が記事にない場合は止まります。
4. **書き出す。** HyperFrames があなたのパソコンで MP4 を作成します。

すべての設定は [SKILL.md](skills/blog-to-video/SKILL.md)(英語)にあります。

## よくある質問

### Claude Code でブログ記事を動画にするには?

このスキルをインストールして、記事のリンクを Claude に渡します。Claude が台本を書き、承認すると MP4 ができます。

### 無料ですか?

はい。スキルは MIT ライセンスで、HyperFrames と ffmpeg もオープンソースです。必要なのは Claude Code のプランだけです。

### 日本語の音声は付けられますか?

日本語の音声はまだ確認していないため、音声なしでの利用をおすすめします。英語、スペイン語、ポルトガル語の音声は確認済みです。

### 内容を作り上げることはありませんか?

引用と数字は記事と照合します。それ以外の文は照合しないので、承認する前に台本を読んでください。

### 他の人の記事を使えますか?

許可がある場合だけ使ってください。最後のシーンに著者名を表示します。

## ライセンス

MIT。HyperFrames は HeyGen による Apache 2.0 のプロジェクトです。このプロジェクトは HeyGen および Anthropic とは関係ありません。
