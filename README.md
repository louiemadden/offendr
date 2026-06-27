# OFFENDR

> **No Excuses. No Mercy.**

OFFENDR is a brutally honest motivation web app that obliterates your excuses and tells you exactly how it is. Powered by Groq's lightning-fast LLM inference, it delivers harsh (but not hateful) reality checks to get you off your backside.

## What It Does

You type your excuse. OFFENDR destroys it.

- "I don't feel like going to the gym" → *Your future self is already disappointed in you. GO.*
- "I'll start my diet on Monday" → *Monday is the graveyard of every goal you've abandoned. NOW.*

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS (Brutalist theme) |
| AI | Groq — `llama-3.3-70b-versatile` |
| Database | Supabase (optional — for logging) |

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/your-username/offendr.git
cd offendr
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Fill in your keys:

- **GROQ_API_KEY** — required. Get a free key at [console.groq.com](https://console.groq.com)
- **Supabase keys** — optional. Enables logging of offenses to a database.

### 3. (Optional) Set up Supabase table

If you want offense logging, run this SQL in your Supabase project:

```sql
create table offenses (
  id uuid default gen_random_uuid() primary key,
  user_message text not null,
  offendr_response text not null,
  created_at timestamptz default now()
);

alter table offenses enable row level security;
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deploy instantly to Vercel:

```bash
npx vercel
```

Add your environment variables in the Vercel dashboard.

## Contributing

Pull requests welcome. Keep the brutalist spirit alive — no softening of responses, no comfort zones.

## License

MIT — open source, use it, fork it, deploy it.

---

*OFFENDR is for motivation and entertainment purposes only. Harsh, not hateful.*
