# Manga / Anime-first Developer Portfolio

A cinematic React portfolio concept built around manga/anime scrollytelling.

## Stack
- React + TypeScript
- GSAP + ScrollTrigger
- Lenis
- Framer Motion
- CSS-driven manga textures / panels
- Ky for the AI chatbot service

## Run

```bash
npm install
npm run dev
```

Then open the local Vite URL.

## Notes

The character artwork in the hero is intentionally built from CSS primitives so the project has no external image dependency. Replace `.hero-figure` with your own illustration when ready.

Update project links, social links, email, and content in `src/data/content.ts` and `src/App.tsx`.


## AI Chatbot

The floating chatbot lives in `src/components/AIChatbot.tsx`. Network requests are isolated in `src/service/service.ts` and use `ky`.

The portfolio chatbot sends requests directly to `/api/chat` through `src/service/service.ts` and does not require a browser-side API key or AI environment variable.

The client sends:

```json
{
  "message": "Apa isi portfolio ini?"
}
```

The service accepts common response shapes such as `reply`, `message`, `answer`, `output`, plain-text responses, and OpenAI-style `choices[0].message.content`.
