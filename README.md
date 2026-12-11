# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy on Vercel

Import `DurararaZoro/djyk`, select the `main` branch, and keep the root directory at the repository root. The checked-in `vercel.json` uses the **Other** framework preset, installs with Bun, and runs `bun run build`. Leave **Output Directory** unset: Nitro emits Vercel's Build Output API into `.vercel/output`, including the server function and static assets. Node.js 22 is specified in `package.json`.

Remove any old dashboard overrides for the framework, build command, install command, or output directory, then deploy the latest commit. No environment variables are needed for the current artist website.

## Technology

- TanStack Start
- TypeScript
- React
- Tailwind CSS
