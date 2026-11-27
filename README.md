# coda

**coda** is a free, open-source platform to learn programming by doing. You write real code in your browser and watch it run on a phone, instantly, with live goals that tell you when you got it right.

It starts with **React Native**. More languages can follow as the project grows.

> *Français : coda est une plateforme open source pour apprendre la programmation en pratiquant. Les contributions en français sont bienvenues.*

## Features

- Step-by-step lessons with a short explanation, a code editor and a live phone preview side by side.
- Goals checked as you type, hints when you are stuck.
- Progress saved in your browser: no account, no server.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with TypeScript
- [Tailwind CSS](https://tailwindcss.com) and [Motion](https://motion.dev) for the look and the animations
- [Sandpack](https://sandpack.codesandbox.io) with [react-native-web](https://necolas.github.io/react-native-web/) to run React Native code in the browser

## Project structure

```
src/
  app/            Pages (home and /learn/[slug])
  components/     Lesson player, lesson list, editor theme
  lessons/        One file per lesson, registered in index.ts
  lib/            Progress saved in the browser
```

## Contributing

Lessons, fixes, design ideas and translations are all welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started, including how to write a new lesson.

## License

[MIT](LICENSE)
