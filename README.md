# Lumina AI Builder

AI-powered landing page generator. Enter a prompt and get a production-ready HTML landing page instantly.

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS |
| Backend | Express + Bun + Vercel AI SDK + Google Gemini |
| Database | SQLite (via `bun:sqlite`) |

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Bun](https://bun.sh/) v1.0+
- Google Generative AI API key — get one at [Google AI Studio](https://aistudio.google.com/apikey)

## Setup

### 1. Clone & install

```bash
git clone <repo-url>
cd landingpage-ai-builder
npm run install:all
```

### 2. Add your Gemini API key

```bash
cp server/.env.example server/.env
```

Edit `server/.env` and add your key:

```
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

### 3. Run the app

**Development (both together):**
```bash
npm run dev
```

**Or run separately:**

Terminal 1 — Backend:
```bash
cd server && bun run dev
```

Terminal 2 — Frontend:
```bash
cd client && npm run dev
```

Open http://localhost:3000

## How It Works

1. Create a new project from the dashboard
2. Type a prompt (e.g. "Build a SaaS landing page for a project management tool")
3. AI streams the HTML in real-time — watch the preview update live
4. Switch between Preview and Code tabs, toggle mobile/desktop view
5. Edit code manually and hit Save, or keep prompting to iterate
6. Export the final HTML file when done

## Production Build

```bash
npm run build
npm run start
```

Serves everything on **http://localhost:3001** — single server, no separate client needed.

## Project Structure

```
landingpage-ai-builder/
├── client/                      # React frontend
│   ├── src/
│   │   ├── components/          # UI components
│   │   │   ├── ChatPanel.tsx    # Chat interface
│   │   │   ├── CodeEditor.tsx   # HTML code editor
│   │   │   ├── Dashboard.tsx    # Project management
│   │   │   ├── PreviewFrame.tsx # Live page preview
│   │   │   ├── PromptInput.tsx  # AI prompt input
│   │   │   ├── Workspace.tsx    # Main editor workspace
│   │   │   └── sections/        # Landing page sections
│   │   ├── context/             # React contexts (projects, theme)
│   │   ├── services/api.ts      # Backend API calls
│   │   ├── types.ts
│   │   └── App.tsx
│   └── vite.config.ts           # Vite config with API proxy
├── server/                      # Express + Bun backend
│   ├── src/
│   │   ├── index.ts             # Express entry point
│   │   ├── db/
│   │   │   ├── index.ts         # SQLite via bun:sqlite
│   │   │   └── schema.sql       # Table definitions
│   │   ├── routes/
│   │   │   ├── generate.ts      # AI streaming endpoint
│   │   │   └── projects.ts      # Project CRUD endpoints
│   │   └── services/
│   │       └── ai.ts            # Gemini AI integration
│   ├── .env.example
│   └── package.json
└── package.json                 # Root scripts (concurrently)
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/projects` | List all projects |
| GET | `/api/projects/:id` | Get project + messages |
| POST | `/api/projects` | Create project |
| PUT | `/api/projects/:id` | Update project (name/code) |
| DELETE | `/api/projects/:id` | Delete project |
| POST | `/api/projects/:id/messages` | Add chat message |
| POST | `/api/generate` | Stream AI-generated HTML |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both server and client with hot reload |
| `npm run build` | Build client for production |
| `npm run start` | Start production server (serves client too) |
| `npm run install:all` | Install both client and server dependencies |
