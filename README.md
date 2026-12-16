# CodeRoom — Collaborative Coding Interview Platform

> Working name. Rename it whenever you like.

A real-time platform where an interviewer and a candidate share one code editor, run code in a sandbox, talk over video, and replay the whole session afterwards. Think CoderPad / HackerRank live interviews, built from scratch.

Built as part of the **EduLinkUp** program.

---

## Table of contents

1. [What it does](#what-it-does)
2. [How a session works](#how-a-session-works)
3. [Tech stack](#tech-stack)
4. [Architecture](#architecture)
5. [Project structure](#project-structure)
6. [Data model](#data-model)
7. [API overview](#api-overview)
8. [Getting started](#getting-started)
9. [Roadmap](#roadmap)
10. [Security notes](#security-notes)
11. [Design decisions and trade-offs](#design-decisions-and-trade-offs)
12. [Deployment](#deployment)

---

## What it does

- **Shared code editor.** Two or more people type in the same file at the same time, with live cursors and names.
- **Sandboxed code execution.** Click Run, the code executes in an isolated container, and the output shows for everyone in the room.
- **Video and audio.** Talk face to face while coding.
- **Interviewer tools.** Problem statement, private notes, timer, and scoring.
- **Session replay.** Play back how the code was written, keystroke by keystroke, with a timeline scrubber.
- **No signup for candidates.** They join through an unguessable link.

## How a session works

1. The **interviewer** signs in, creates a room, picks a language, and optionally attaches a problem.
2. The interviewer shares the room link.
3. The **candidate** opens the link and lands in the same room.
4. Both edit the same code. Either can click **Run**.
5. They talk over video.
6. After the interview, the interviewer opens **Replay**, adds notes, and leaves a score.

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | React + Vite + TypeScript | Fast dev loop, simple SPA |
| Styling | Tailwind CSS | Quick, consistent UI |
| Routing | React Router | Client-side routes (`/room/:id`) |
| Editor | Monaco Editor | The editor behind VS Code |
| Real-time sync | Yjs (CRDT) + `y-websocket` + `y-monaco` | Conflict-free simultaneous editing |
| Backend | Node.js + Express + TypeScript | REST API and WebSocket in one server |
| Database | PostgreSQL + Prisma | Rooms, users, notes, replay events |
| Queue | BullMQ + Redis | Handle many Run requests safely |
| Code execution | Judge0 (Docker) | Sandboxed multi-language execution |
| Video | LiveKit (or raw WebRTC) | Audio and video calls |
| Auth | JWT or session cookies | Interviewer accounts |

## Architecture

```
┌──────────────┐                         ┌───────────────────────────┐
│ Interviewer  │──┐                      │        Express server     │
│ (React app)  │  │   REST (HTTPS)       │  • Auth, rooms, notes     │
└──────────────┘  ├─────────────────────▶│  • /api/execute → queue   │
┌──────────────┐  │   WebSocket (Yjs)    │  • Yjs sync + persistence │
│ Candidate    │──┤─────────────────────▶│                           │
│ (React app)  │  │                      └──────┬──────────┬─────────┘
└──────────────┘  │                             │          │
        │         │   WebRTC (via LiveKit)      ▼          ▼
        └─────────┴──────────────▶ LiveKit   PostgreSQL   Redis (BullMQ)
                                                              │
                                                              ▼
                                                      Worker → Judge0
                                                      (Docker sandbox)
```

Three independent real-time channels:

1. **Text sync**: WebSocket carrying Yjs updates.
2. **Video/audio**: WebRTC, handled by LiveKit.
3. **Code execution**: HTTP request → queue → sandbox worker → result pushed back to the room.

## Project structure

```
coderoom/
├── client/                  # React + Vite
│   └── src/
│       ├── pages/           # Home, Login, Room, Replay
│       ├── components/      # CodeEditor, OutputPanel, ProblemPanel,
│       │                    # NotesPanel, VideoCall, Timer
│       ├── lib/             # api client, yjs setup, socket helpers
│       └── main.tsx
├── server/                  # Express
│   ├── prisma/schema.prisma
│   └── src/
│       ├── routes/          # auth, rooms, execute, notes, replay
│       ├── middleware/      # auth, rate limiting, error handling
│       ├── services/        # judge0, queue, replay recorder
│       ├── ws/              # Yjs WebSocket setup
│       ├── workers/         # BullMQ execution worker
│       └── index.ts
├── docker-compose.yml       # postgres, redis, judge0
├── .env.example
└── README.md
```

## Data model

Starting point. Adjust as you build.

| Table | Key fields |
|---|---|
| `User` | id, email, passwordHash, name, createdAt |
| `Room` | id (random, unguessable), ownerId, language, problemId, status, createdAt, endedAt |
| `Problem` | id, title, descriptionMarkdown, starterCode, ownerId |
| `TestCase` | id, problemId, input, expectedOutput, isHidden |
| `Note` | id, roomId, authorId, content, score, createdAt |
| `Execution` | id, roomId, language, sourceCode, stdout, stderr, status, timeMs, memoryKb, createdAt |
| `ReplayEvent` | id, roomId, timestampMs, yjsUpdate (binary) |

## API overview

| Method | Route | Purpose | Auth |
|---|---|---|---|
| POST | `/api/auth/register` | Create interviewer account | Public |
| POST | `/api/auth/login` | Log in | Public |
| POST | `/api/rooms` | Create a room | Interviewer |
| GET | `/api/rooms/:id` | Room info (public fields only) | Anyone with link |
| POST | `/api/execute` | Queue a code run | Room participant |
| GET | `/api/execute/:jobId` | Get run result | Room participant |
| GET/POST | `/api/rooms/:id/notes` | Private notes and score | Interviewer only |
| GET | `/api/rooms/:id/replay` | Replay events | Interviewer only |
| WS | `/<roomId>` | Yjs document sync | Room participant |

## Getting started

### Prerequisites

- Node.js 20+
- Docker and Docker Compose
- Git

### 1. Clone and install

```bash
git clone <your-repo-url> coderoom
cd coderoom

cd client && npm install && cd ..
cd server && npm install && cd ..
```

### 2. Environment variables

Copy `.env.example` to `.env` in both `client/` and `server/`.

**server/.env**
```
PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/coderoom
REDIS_URL=redis://localhost:6379
JWT_SECRET=change-me
JUDGE0_URL=http://localhost:2358
CLIENT_ORIGIN=http://localhost:5173
```

**client/.env**
```
VITE_API_URL=http://localhost:3001
VITE_WS_URL=ws://localhost:3001
```

### 3. Start infrastructure

```bash
docker compose up -d      # postgres, redis, judge0
```

### 4. Set up the database

```bash
cd server
npx prisma migrate dev
```

### 5. Run the apps

```bash
# terminal 1
cd server && npm run dev

# terminal 2
cd client && npm run dev
```

Open `http://localhost:5173`, create a room, and open the room link in a second browser window to test live sync.

## Roadmap

Work through these in order. Don't start the next one until the current one works end to end.

### Milestone 1: Shared editor (the first win)
- [ ] Scaffold `client/` (Vite + React + TS) and `server/` (Express + TS)
- [ ] Render Monaco on a page
- [ ] Connect Monaco to Yjs through `y-websocket`
- [ ] Two browser tabs on the same URL see each other's typing and cursors

### Milestone 2: Rooms
- [ ] `POST /api/rooms` returns a random unguessable ID
- [ ] `/room/:roomId` route in React
- [ ] Room table in PostgreSQL
- [ ] Persist the Yjs document so a room survives a server restart

### Milestone 3: Run code
- [ ] Judge0 running locally through Docker Compose
- [ ] `POST /api/execute` calls Judge0 and returns stdout/stderr
- [ ] Output panel in the UI, visible to everyone in the room
- [ ] Language selector (start with JavaScript and Python)
- [ ] Move execution behind a BullMQ queue and add rate limiting

### Milestone 4: Auth and roles
- [ ] Interviewer register/login
- [ ] Candidates join by link without an account
- [ ] Role-based UI: interviewer sees tools the candidate does not

### Milestone 5: Interview tools
- [ ] Problem panel (Markdown rendering)
- [ ] Private interviewer notes and score
- [ ] Interview timer

### Milestone 6: Video
- [ ] LiveKit integration (or raw WebRTC)
- [ ] Mute, camera toggle, and leave controls

### Milestone 7: Session replay
- [ ] Record timestamped Yjs updates during the session
- [ ] Replay page with a play/pause and timeline scrubber
- [ ] Show run events (when code was executed and the result) on the timeline

### Milestone 8: Polish and proof
- [ ] Test cases with pass/fail results
- [ ] More languages
- [ ] Load test (simulate many concurrent rooms and runs) and record the numbers
- [ ] Architecture diagram and the decisions section below, finished
- [ ] Live deployment and a 60-second demo video

### Stretch ideas
- [ ] AI assistant that gives the interviewer hints or reviews the candidate's code
- [ ] Replace Judge0 with your own Docker-based sandbox
- [ ] Write a small CRDT yourself and compare it with Yjs
- [ ] Code-quality and complexity summary at the end of a session

## Security notes

Running strangers' code is the riskiest part of this project. Treat these as requirements, not extras.

- **Sandbox every execution.** Use containers with CPU, memory, and wall-clock time limits, and no network access.
- **Limit output size** so a program printing endlessly can't crash the server.
- **Rate-limit `/api/execute`** per user and per room.
- **Use random, long room IDs** (`crypto.randomUUID()` or `nanoid`) so links can't be guessed.
- **Enforce roles on the server.** Never rely on hiding buttons in the UI. Notes and replay endpoints must check that the requester is the interviewer.
- **Validate the room ID and token** when a WebSocket connects.
- **Hash passwords** (bcrypt or argon2) and keep secrets in environment variables.
- **Set CORS** to your frontend origin only.

## Design decisions and trade-offs

Fill this in as you build. This section is what turns the project from a tutorial clone into evidence of engineering judgement.

| Decision | Options considered | Chosen | Why |
|---|---|---|---|
| Sync approach | OT vs CRDT | CRDT (Yjs) | |
| Code execution | Judge0 vs custom Docker | | |
| Video | LiveKit vs raw WebRTC | | |
| Replay storage | Full snapshots vs update log | | |
| Hosting | | | |

Also log the hardest bug you hit and how you fixed it. It makes a good blog post and a good interview story.

## Deployment

| Part | Suggested host |
|---|---|
| Frontend (static build) | Vercel or Netlify |
| Express + WebSocket server | Railway, Render, or Fly.io (needs long-lived connections) |
| PostgreSQL | Neon or Supabase |
| Redis | Upstash or the host's add-on |
| Judge0 | A small VPS or the host's Docker service |
| Video | LiveKit Cloud (free tier) |

Deploy a bare version after Milestone 2 instead of waiting until the end. It surfaces CORS, WebSocket, and environment problems early.

## Resume line

> Built a real-time collaborative coding interview platform with CRDT-based multi-user editing, sandboxed multi-language code execution, WebRTC video, and session replay.

## License

MIT
