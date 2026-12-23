'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const pkg = require('../package.json');
const supunAi = require('../src');

const { SupunAI, createAgent, createRouter, sinhala, google } = supunAi;

test('package metadata matches v1 and supunofc.site', () => {
  assert.equal(pkg.name, 'supun-ai');
  assert.equal(pkg.version, '1.0.0');
  assert.equal(pkg.homepage, 'https://supunofc.site');
  assert.equal(supunAi.version, '1.0.0');
  assert.equal(supunAi.website, 'https://supunofc.site');
});

test('Sinhala, Singlish & multi-language detection', () => {
  assert.equal(sinhala.detectLanguage('ආයුබෝවන් කොහොමද?'), 'si');
  assert.equal(sinhala.detectLanguage('kohomada oyata? mata udaw karanna'), 'singlish');
  assert.equal(sinhala.detectLanguage('Hello, how are you today?'), 'en');
  assert.equal(sinhala.detectLanguage('வணக்கம்'), 'ta');
  assert.equal(sinhala.detectLanguage('नमस्ते'), 'hi');
  assert.equal(sinhala.detectLanguage('こんにちは'), 'ja');
  assert.equal(sinhala.detectLanguage('안녕하세요'), 'ko');
  assert.equal(sinhala.detectLanguage('Hello', 'si'), 'si');
});

test('Sinhala, Singlish, and English math evaluation', () => {
  assert.equal(google.tryEvaluateMath('125 වැඩි 8 කීයද?'), '125 × 8 = 1000');
  assert.equal(google.tryEvaluateMath('100 බෙදා 4 සමාන කීයද?'), '100 ÷ 4 = 25');
  assert.equal(google.tryEvaluateMath('25 wadi 4 keeyada?'), '25 × 4 = 100');
  assert.equal(google.tryEvaluateMath('50 + 25 - 10'), '50 + 25 - 10 = 65');
});

test('Intent detection across Sinhala, Singlish, and English', () => {
  assert.equal(sinhala.detectIntent('https://youtu.be/abc123 download karanna').intent, 'ytdl');
  assert.equal(sinhala.detectIntent('https://www.tiktok.com/@user/video/123456').intent, 'ytdl');
  assert.equal(sinhala.detectIntent('https://www.instagram.com/reel/abc123/').intent, 'ytdl');
  assert.equal(sinhala.detectIntent('https://www.facebook.com/watch/?v=123456').intent, 'ytdl');
  assert.equal(sinhala.detectIntent('https://x.com/user/status/123456').intent, 'ytdl');

  const songReq = sinhala.detectIntent('supun mata lelena song eka dennako');
  assert.equal(songReq.intent, 'ytdl');
  assert.equal(songReq.audioOnly, true);
  assert.equal(songReq.cleanQuery, 'lelena');

  const siSongReq = sinhala.detectIntent('ලෙලෙන ගීතය ඩවුන්ලෝඩ් කරලා දෙන්න');
  assert.equal(siSongReq.intent, 'ytdl');
  assert.equal(siSongReq.audioOnly, true);
  assert.equal(siSongReq.cleanQuery, 'ලෙලෙන');

  assert.equal(sinhala.detectIntent('https://supunofc.site scrape karanna').intent, 'scrape');
  const siteAnalyze = sinhala.detectIntent('supunofc.site eka analyze karala denna');
  assert.equal(siteAnalyze.intent, 'scrape');
  assert.equal(siteAnalyze.url, 'https://supunofc.site');

  const siteInspect = sinhala.detectIntent('supunofc.site inspect karanna');
  assert.equal(siteInspect.intent, 'inspect');
  assert.equal(siteInspect.url, 'https://supunofc.site');

  const dbgIntent = sinhala.detectIntent('me code eka run karala bug fix karanna:\n```js\nconsole.log(x)\n```');
  assert.equal(dbgIntent.intent, 'debug');

  const trIntent = sinhala.detectIntent('translate to Sinhala: Good morning');
  assert.equal(trIntent.intent, 'translate');
  assert.equal(trIntent.targetLang.toLowerCase(), 'sinhala');
  assert.equal(trIntent.cleanQuery, 'Good morning');

  const badRun = supunAi.debugger.runJavaScript('console.log(unknownVar);');
  assert.equal(badRun.ok, false);
  assert.ok(badRun.error.includes('ReferenceError'));

  const goodRun = supunAi.debugger.runJavaScript('console.log(2 + 3);');
  assert.equal(goodRun.ok, true);
  assert.equal(goodRun.stdout, '5');

  const parsed = supunAi.web.parseHtml(
    '<html><head><title>Test</title></head><body><h1>Phones</h1><img src="/img/phone.png" alt="phone price" /></body></html>',
    'https://example.com'
  );
  assert.equal(parsed.image, 'https://example.com/img/phone.png');
  assert.equal(parsed.imageDetails.length, 1);
  assert.equal(parsed.imageDetails[0].url, 'https://example.com/img/phone.png');
  assert.equal(sinhala.detectIntent('sinduwak hadanna adaraya gana').intent, 'music');
  assert.equal(sinhala.detectIntent('ගීතයක් හදන්න').intent, 'music');
  assert.equal(sinhala.detectIntent('lassana image ekak hadanna').intent, 'image');
  assert.equal(sinhala.detectIntent('පින්තූරයක් හදන්න').intent, 'image');
  assert.equal(sinhala.detectIntent('search Sri Lanka cricket').intent, 'search');
  assert.equal(sinhala.detectIntent('කෝඩ් එකක් ලියන්න').intent, 'code');
  assert.equal(sinhala.detectIntent('25 වැඩි 4').intent, 'math');
  assert.equal(sinhala.detectIntent('ආයුබෝවන්').intent, 'chat');
});

test('SupunAI agent handles Sinhala/Singlish greetings, math, and image generation', async () => {
  const agent = createAgent();
  assert.ok(agent instanceof SupunAI);

  const greetSi = await agent.ask('ආයුබෝවන්');
  assert.equal(greetSi.language, 'si');
  assert.equal(greetSi.intent, 'chat');
  assert.ok(greetSi.answer.includes('Supun AI'));

  const mathRes = await agent.ask('12 වැඩි 12 කීයද?');
  assert.equal(mathRes.intent, 'math');
  assert.equal(mathRes.answer, '12 × 12 = 144');

  const imgRes = await agent.ask('generate image of a cyberpunk lion');
  assert.equal(imgRes.intent, 'image');
  assert.ok(imgRes.answer.startsWith('https://image.pollinations.ai/prompt/'));

  assert.equal(agent.history.length, 6);
  agent.resetHistory();
  assert.equal(agent.history.length, 0);
});

test('Express router can be instantiated', () => {
  const router = createRouter();
  assert.equal(typeof router, 'function');
  assert.ok(Array.isArray(router.stack));
  assert.ok(router.stack.length >= 10);
});
