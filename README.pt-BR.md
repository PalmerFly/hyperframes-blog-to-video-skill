# Skill open source do Claude Code para transformar um artigo em vídeo, feita com HyperFrames

[English](README.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [日本語](README.ja.md)

Skill open source do Claude Code que transforma um artigo de blog em vídeo. Ela lê o artigo a partir de uma URL ou de um arquivo Markdown, confere se cada citação e cada número do vídeo estão no texto e gera um MP4 com HyperFrames, com narração local opcional. Grátis e com licença MIT.

![Vídeo feito a partir de um artigo sobre anos bissextos: título, número principal, lista e citação](docs/example.gif)

Este é o [artigo de exemplo](skills/blog-to-video/examples/leap-years) deste repositório, transformado em vídeo pela skill.

## Como começar

1. Instale a skill:

   ```bash
   npx skills add PalmerFly/hyperframes-blog-to-video-skill
   ```

   Ou dentro do Claude Code:

   ```
   /plugin marketplace add PalmerFly/hyperframes-blog-to-video-skill
   /plugin install blog-to-video@hyperframes-blog-to-video-skill
   ```

2. Tenha o Node 22 ou superior e o `ffmpeg` instalados.
3. Peça ao Claude Code:

   ```
   Transforme este artigo em um vídeo: https://example.com/meu-artigo
   ```

O Claude escreve um roteiro, você aprova e ele gera o vídeo.

## O que você pode fazer

- **Resumo para LinkedIn ou X:** as ideias principais em menos de um minuto.
- **Vídeo vertical para Shorts, Reels ou TikTok:** o mesmo artigo em 9:16.
- **Vídeo para o próprio artigo:** para quem prefere assistir.
- **Newsletter ou novidades do produto:** qualquer texto em Markdown serve.

## Como funciona

1. **Lê.** Salva o texto e as imagens do artigo, sem menus nem anúncios.
2. **Escreve.** O Claude prepara de 5 a 9 cenas só com o que o artigo diz: títulos, ideias principais, citações, números, listas e imagens.
3. **Confere.** Para se uma citação não for literal ou se um número não estiver no artigo.
4. **Gera o vídeo.** O HyperFrames cria o MP4 no seu computador.

Todas as opções estão em [SKILL.md](skills/blog-to-video/SKILL.md) (em inglês).

## Perguntas frequentes

### Como transformo um artigo em vídeo com o Claude Code?

Instale esta skill e envie ao Claude o link do artigo. O Claude escreve o roteiro, você aprova e ele gera um MP4.

### É grátis?

Sim. A skill tem licença MIT, e o HyperFrames e o ffmpeg são open source. Você só precisa do seu plano do Claude Code.

### Ela pode narrar o artigo?

Sim, com o Kokoro, um modelo de voz que roda no seu computador. Ele precisa do Python. Para português, use a voz `pf_dora`. Sem voz, o vídeo fica mudo.

### Em quais idiomas funciona?

O texto na tela pode estar no idioma do seu artigo. Testamos a voz em inglês, espanhol e português.

### Ela pode inventar algo?

As citações e os números são comparados com o artigo. As outras frases não, então leia o roteiro antes de aprovar.

### Posso usar um artigo que não é meu?

Só com permissão. A skill dá crédito ao autor na última cena.

## Licença

MIT. O HyperFrames é Apache 2.0, da HeyGen. Este projeto não é afiliado à HeyGen nem à Anthropic.
