# React + Supabase Starter

A minimal React 19 + Vite + TypeScript + Tailwind + Supabase starter.

## Quick Start

1. **Clone and install**
   ```bash
   git clone <your-repo-url>
   cd react-supabase-starter
   npm install
   ```

2. **Add environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Then open `.env.local` and fill in your Supabase project URL and anon key.
   Get these from: https://supabase.com → Your Project → Settings → API

3. **Run the dev server**
   ```bash
   npm run dev
   ```

## Stack

- [React 19](https://react.dev)
- [Vite](https://vitejs.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Supabase](https://supabase.com)
- [React Router v7](https://reactrouter.com)

## Using Supabase

Import the client anywhere in your app:

```ts
import { supabase } from "@/lib/supabase/client";

const { data, error } = await supabase.from("your_table").select("*");
```

## Deployment

Deploy to [Netlify](https://netlify.com). Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in the Netlify dashboard.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
