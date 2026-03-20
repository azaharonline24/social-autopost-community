# 🚀 Social Autopost — Community Edition

> **Free & open-source** AI social media automation. Self-host, no API costs.
> Browser-based — post to X, Instagram, Facebook, LinkedIn, YouTube.

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](./docker-compose.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D20-green.svg)](https://nodejs.org)
[![Python](https://img.shields.io/badge/python-%3E%3E3.10-blue.svg)](https://python.org)

![Community Edition](https://img.shields.io/badge/edition-community-brightgreen)

---

## ✨ What You Get (100% Free)

- 🤖 **AI Content Generation** — OpenAI, Anthropic, Google, Groq, Ollama
- 📱 **5 Platforms** — X, Instagram, Facebook, LinkedIn, YouTube
- 🦊 **Anti-Detect Browser** — Camoufox (no API costs)
- 📅 **Smart Scheduling** — Schedule posts for optimal times
- 🔄 **Cross-Platform** — One idea → adapted for all platforms
- 🔒 **Privacy First** — Self-host, use local AI (Ollama)
- 🐳 **Docker Ready** — One-command deployment
- 👥 **Multi-User** — Team-friendly with Clerk auth

See [COMMUNITY.md](COMMUNITY.md) for full feature list and premium comparison.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+
- **Python** 3.10+
- **Docker** (recommended) or manual setup
- [Supabase](https://supabase.com) account (free)
- [Clerk](https://clerk.com) account (free)
- At least one AI key ([Groq](https://console.groq.com) is free)

### 1. Clone

```bash
git clone https://github.com/azaharonline24/social-autopost-community.git
cd social-autopost-community
```

### 2. Configure

```bash
cp .env.example .env
nano .env
```

📖 **Need help?** See [SETUP.md](SETUP.md) for step-by-step instructions for Clerk, Supabase, and AI providers.

### 3. Launch

**Docker (easiest):**
```bash
docker-compose up -d
```

**Manual:**
```bash
# Terminal 1: Web app
npm install && npx prisma generate && npx prisma db push && npm run dev

# Terminal 2: Engine
cd engine && pip install -r requirements.txt && python main.py

# Terminal 3: Ollama (optional)
ollama serve
```

**VPS (one command):**
```bash
bash setup.sh
```

### 4. Open

```
http://localhost:3000
```

---

## 🏗️ Architecture

```
┌───────────────────── Your Server ─────────────────────┐
│                                                        │
│  Next.js App (port 3000)                               │
│  ├─ Landing page + Dashboard                           │
│  ├─ API Routes (posts, accounts, AI, scheduler)        │
│  └─ Clerk Auth                                         │
│                                                        │
│  Python Engine (port 8001)                             │
│  ├─ FastAPI Server                                     │
│  ├─ Camoufox Browser (anti-detect)                     │
│  ├─ Platform Handlers (X, IG, FB, LI, YT)              │
│  └─ Encrypted Session Storage                          │
│                                                        │
│  Ollama (port 11434) [optional]                        │
│  └─ Free Local AI (Llama 3.1, Mistral, etc.)          │
│                                                        │
└────────────────────────────────────────────────────────┘
         │                    │
         ▼                    ▼
  ┌─────────────┐    ┌──────────────┐
  │  Clerk.com  │    │  Supabase    │
  │  (Auth)     │    │  (Postgres)  │
  └─────────────┘    └──────────────┘
```

---

## ⚙️ Configuration

### Required

| Variable | Description | Get it from |
|----------|-------------|-------------|
| `CLERK_PUBLISHABLE_KEY` | Clerk public key | [clerk.com](https://clerk.com) |
| `CLERK_SECRET_KEY` | Clerk secret key | [clerk.com](https://clerk.com) |
| `DATABASE_URL` | Postgres connection | [supabase.com](https://supabase.com) |
| `ENGINE_SECRET` | Engine auth secret | Run `openssl rand -hex 16` |
| `COOKIE_ENCRYPTION_KEY` | Session encryption | Run `openssl rand -hex 32` |

### AI (pick at least one)

| Variable | Provider | Free tier |
|----------|----------|-----------|
| `GROQ_API_KEY` | Groq | ✅ Generous |
| `OPENAI_API_KEY` | OpenAI | $5 credit |
| `GOOGLE_AI_API_KEY` | Google | ✅ Gemini Flash |
| `ANTHROPIC_API_KEY` | Anthropic | $5 credit |
| `OLLAMA_URL` | Ollama | ✅ Completely free |

### Optional

| Variable | Description |
|----------|-------------|
| `TAVILY_API_KEY` | Web search for trend research |

📖 **Full setup guide:** [SETUP.md](SETUP.md)

---

## 📊 Supported Platforms

| Platform | Post | Like | Comment | Follow |
|----------|:----:|:----:|:-------:|:------:|
| X (Twitter) | ✅ | ✅ | ✅ | ✅ |
| Instagram | ✅ | ✅ | ✅ | ✅ |
| Facebook | ✅ | ✅ | ✅ | — |
| LinkedIn | ✅ | ✅ | ✅ | ✅ |
| YouTube | ✅ | — | ✅ | — |

---

## 🐳 Docker

```bash
# Start everything
docker-compose up -d

# With Ollama (local AI)
docker-compose --profile with-ollama up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

## 🖥️ VPS Deployment

```bash
# One-command setup (Ubuntu/Debian)
bash setup.sh

# Then configure
nano .env

# Push database
npx prisma db push

# Restart
pm2 restart all
```

📖 See [SETUP.md](SETUP.md) for Nginx + SSL setup.

---

## 🛡️ Security

- 🔐 Cookies encrypted with AES-256 before storage
- 🔑 Engine API requires shared secret auth
- 🛡️ Rate limiter prevents account bans
- 🔒 Row Level Security via Supabase
- 🚫 No plaintext credentials stored

---

## 🤝 Contributing

Contributions welcome! Here's how:

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing`)
5. Open a Pull Request

### Ideas for contributions:
- Add new platform support (TikTok, Threads, etc.)
- Improve anti-detection techniques
- Add image generation
- Build a content calendar UI
- Translate the interface

---

## 📄 License

MIT License — free to use, modify, and redistribute.

See [LICENSE](LICENSE).

---

## 💎 Want More?

This is the free community edition.

**[Social Autopost Premium](https://github.com/azaharonline24/social-autopost)** adds:
- Growth automation (auto-like, follow, comment)
- AI analytics & insights
- Voice cloning / style learning
- Competitor monitoring
- Managed hosting option
- Priority support

See [COMMUNITY.md](COMMUNITY.md) for full comparison.

---

## ⭐ Star History

If this project helps you, please star it! ⭐

[![Star History Chart](https://api.star-history.com/svg?repos=azaharonline24/social-autopost-community&type=Date)](https://star-history.com/#azaharonline24/social-autopost-community&Date)

---

## 💬 Links

- 🐛 [Issues](https://github.com/azaharonline24/social-autopost-community/issues)
- 📖 [Setup Guide](SETUP.md)
- 📋 [Feature Comparison](COMMUNITY.md)
- 💎 [Premium Version](https://github.com/azaharonline24/social-autopost)
