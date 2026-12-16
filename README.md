# Emo-Coder: The Sentient Syntax Weave

A Next.js app where you pick an emotion (or draw a kinetic gesture), set an intensity, and generate pseudo-code that is shown in a visualizer.

## Features

- Emotion matrix: Joy, Anger, Sadness, Neutral, Frustration, Inspiration, Tiredness
- Intensity control and a generate action
- Kinetic input canvas that maps a gesture to an emotion and intensity
- Code visualizer for the generated output

## Stack

- Next.js 15, React, TypeScript, Tailwind CSS
- Firebase Genkit (`getPseudoCode` server action)

## Setup

Prerequisite: Node.js 20 or newer.

```bash
npm install
npm run dev
```

The dev script uses port 9002. You will need whatever Gemini / Genkit credentials the `src/ai` and `src/lib/actions` code expects (use a local env file; do not commit secrets).

## License

MIT. See [LICENSE](LICENSE).
