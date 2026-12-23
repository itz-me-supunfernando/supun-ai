# Supun AI (`supun-ai`) v1.0.0

**Supun AI** යනු සිංහල (Sinhala Unicode), Singlish (Romanized Sinhala) සහ English සඳහා පූර්ණ සහය දක්වන multi-tool **AI Agent** npm පැකේජයකි.

- **Version**: `1.0.0` (v1)
- **Website**: [https://supunofc.site](https://supunofc.site)
- **Creator**: `@Supunfernando`

---

## Features (විශේෂාංග)

- **Smart AI Agent (`agent.ask`)**: සිංහල, Singlish හෝ English ප්‍රශ්න හඳුනාගෙන ස්වයංක්‍රීයව අදාළ tool එක වෙත යොමු කරයි (Chat, Code, Search, Math, Image, Music, Web Scrape, YouTube Download).
- **Full Sinhala & Singlish Support**: සිංහල Unicode (`සිංහල`), Singlish (`kohomada`, `sinduwak hadanna`, `25 wadi 4`) සහ සිංහල ගණිත ගැටළු (`25 වැඩි 4 කීයද?`) සඳහා සම්පූර්ණ සහය.
- **Multi-Provider AI Chat**: Pollinations AI + Duck.ai (`gpt-6-luna`, `claude-haiku-5-5`, `mistral-small-2603`, `gemma4-31b`, `gpt-4o`, etc.) + Conversation Memory.
- **Google + DuckDuckGo + Bing Search**: ක්ෂණික පිළිතුරු, ගණිත විසඳුම් සහ AI සාරාංශ.
- **Web Scraper**: `axios` + `cheerio` (JS-heavy වෙබ් අඩවි සඳහා `puppeteer` fallback සමඟ).
- **AI Music Generator**: `aisong.io` හරහා ස්වයංක්‍රීයව ගීත නිර්මාණය, showcase සහ community tracks ලබා ගැනීම.
- **AI Image Generator**: Pollinations Flux model මගින් AI පින්තූර URL නිර්මාණය.
- **YouTube Downloader**: Cobalt API + Cheerio fallback.
- **Express Router (`createRouter`)**: සියලුම endpoints එකවර Express API එකකට සම්බන්ධ කළ හැක.
- **CLI Tool**: Terminal එකෙන් ඍජුවම භාවිතා කළ හැක (`supun-ai`).

---

## Installation

```bash
npm install supun-ai
# or
pnpm add supun-ai
```

*(Optional)* For Duck.ai browser challenge & Puppeteer scraping:
```bash
npm install puppeteer
```

---

## Usage (භාවිතය)

### 1. AI Agent (Sinhala / Singlish / English)

```js
const { SupunAI } = require('supun-ai');

const agent = new SupunAI({
  model: 'gpt-4o',
  language: 'auto', // 'auto' | 'si' | 'singlish' | 'en'
});

async function run() {
  // Sinhala chat
  const r1 = await agent.ask('ආයුබෝවන්! ශ්‍රී ලංකාව ගැන කෙටියෙන් කියන්න.');
  console.log(r1.answer);

  // Sinhala Math
  const r2 = await agent.ask('125 වැඩි 8 කීයද?');
  console.log(r2.answer); // 125 × 8 = 1000

  // Singlish Image generation
  const r3 = await agent.ask('lassana Sinhala lion kenekge image ekak hadanna');
  console.log(r3.answer); // https://image.pollinations.ai/...

  // Direct methods
  const searchRes = await agent.search('Supun AI supunofc.site');
  const codeRes = await agent.code('write a Node.js express server', { codeLang: 'javascript' });
  const pageData = await agent.scrape('https://supunofc.site');
  const song = await agent.music('A calm acoustic song about Sri Lanka', { title: 'Lanka' });
  const yt = await agent.ytdl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
}

run();
```

### 2. Express API Router

```js
const express = require('express');
const { createRouter } = require('supun-ai');

const app = express();
app.use(express.json());
app.use('/api', createRouter());

app.listen(3000, () => console.log('Supun AI running on port 3000'));
```

### 3. CLI Usage

```bash
npx supun-ai "ආයුබෝවන්! මට Python hello world code එකක් දෙන්න"
npx supun-ai --interactive
```

---

## License

MIT © [@Supunfernando](https://supunofc.site)
