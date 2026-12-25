# Open-source blog to video skill for Claude Code, made with HyperFrames

**English** · [Español](README.es.md) · [Português](README.pt-BR.md) · [Deutsch](README.de.md) · [日本語](README.ja.md)

An open-source Claude Code skill that turns a blog post into a video. It reads the post from a URL or a Markdown file, checks that every quote and number in the video is in the post, and renders an MP4 with HyperFrames, with an optional local voiceover. Free and MIT-licensed.

![Video made from a blog post about leap years: title, key number, list and quote](docs/example.gif)

This is the [example post](skills/blog-to-video/examples/leap-years) in this repo, turned into a video by the skill.

## Quickstart

1. Install the skill:

   ```bash
   npx skills add PalmerFly/hyperframes-blog-to-video-skill
   ```

   Or from npm, in your project's folder:

   ```bash
   npx hyperframes-blog-to-video
   ```

   Or inside Claude Code:

   ```
   /plugin marketplace add PalmerFly/hyperframes-blog-to-video-skill
   /plugin install blog-to-video@hyperframes-blog-to-video-skill
   ```

2. Have Node 22+ and `ffmpeg` installed.
3. Ask Claude Code:

   ```
   Turn this blog post into a video: https://example.com/my-post
   ```

Claude writes a script, you approve it, and it renders the video.

## What you can make with it

- **Post summary for LinkedIn or X:** the main ideas in under a minute.
- **Vertical video for Shorts, Reels or TikTok:** the same post in 9:16.
- **Video for the post itself:** for people who prefer to watch.
- **Newsletter or release notes:** any text in Markdown works.

## How it works

1. **Read.** It saves the text and images of the post, without menus or ads.
2. **Write.** Claude prepares 5 to 9 scenes using only what the post says: titles, key points, quotes, numbers, lists and images.
3. **Check.** It stops if a quote isn't word for word or a number isn't in the post.
4. **Render.** HyperFrames makes the MP4 on your computer.

All the options are in [SKILL.md](skills/blog-to-video/SKILL.md).

## FAQ

### How do I turn a blog post into a video with Claude Code?

Install this skill and give Claude the link to the post. Claude writes the script, you approve it, and it renders an MP4.

### Is it free?

Yes. The skill is MIT-licensed, and HyperFrames and ffmpeg are open source. You only need your Claude Code plan.

### Can it read the post aloud?

Yes, with Kokoro, a voice model that runs on your computer. It needs Python. Without a voice, the video is silent.

### Which languages does it work in?

The text on screen can be in any language your post is in. We've tested the voice in English, Spanish and Portuguese. Kokoro has no German voice.

### Can it make things up?

Quotes and numbers are checked against the post. Other sentences aren't, so read the script before you approve it.

### Can I use a post that isn't mine?

Only with permission. The skill credits the author on the last scene.

## License

MIT. HyperFrames is Apache 2.0, by HeyGen. This project isn't affiliated with HeyGen or Anthropic.
