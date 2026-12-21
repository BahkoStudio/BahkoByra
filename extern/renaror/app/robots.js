// Indexering på (Claudio via Mathias 2026-12-21: "lägg upp sidan"). Sidorna har self-canonical (kopiera.mjs).
const BOTAR = ['Google-Extended', 'Applebot-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'PerplexityBot'];
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }, ...BOTAR.map((userAgent) => ({ userAgent, allow: '/' }))],
    sitemap: 'https://www.renaror.se/sitemap.xml',
    host: 'https://www.renaror.se',
  };
}
