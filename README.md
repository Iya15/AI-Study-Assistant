# AI Study Assistant

> An AI-powered study companion for BSIT and college students — built as a portfolio-quality SaaS application.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Gemini-1.5_Flash-4285F4?logo=google&logoColor=white)

---

## Features

| Feature | Status |
|---|---|
| User Authentication (JWT) | Milestone 2 |
| AI Chat Assistant | Milestone 3 |
| Smart Flashcards | Milestone 4 |
| PDF Summarizer | Milestone 5 |
| Study Notes | Milestone 6 |
| Code Debugger | Milestone 7 |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS v4 |
| Backend | Node.js + Express 5 |
| Database | PostgreSQL via [Neon](https://neon.tech) (free tier) |
| ORM | Prisma 7 |
| Auth | JWT + bcrypt |
| AI | Google Gemini 1.5 Flash API |
| File Storage | Cloudinary (free tier) |
| Deployment | Vercel (frontend) + Render (backend) |

---

## Project Structure

```
ai-study-assistant/
├── client/               # React + Vite frontend
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Route-level page components
│       ├── hooks/        # Custom React hooks
│       ├── context/      # React context providers
│       ├── services/     # Axios API call wrappers
│       └── utils/        # Pure helper functions
│
├── server/               # Node.js + Express backend
│   ├── controllers/      # Request handlers (thin, call services)
│   ├── routes/           # Express route definitions
│   ├── middleware/        # Auth, validation, error handling
│   ├── services/         # Business logic, AI, file storage
│   ├── prisma/           # Prisma schema
│   └── utils/            # Shared server helpers
│
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- A [Neon](https://neon.tech) free PostgreSQL database
- A [Cloudinary](https://cloudinary.com) free account
- A [Google AI Studio](https://aistudio.google.com) API key (Gemini)

### 1. Clone & install

```bash
git clone <your-repo-url>
cd ai-study-assistant

# Install frontend deps
cd client && npm install

# Install backend deps
cd ../server && npm install
```

### 2. Configure environment

```bash
# In /server
cp .env.example .env
# Fill in your DATABASE_URL, JWT_SECRET, Cloudinary keys, Gemini API key
```

### 3. Run database migrations

```bash
cd server
npx prisma migrate dev --name init
```

### 4. Start development servers

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

---

## License

MIT
