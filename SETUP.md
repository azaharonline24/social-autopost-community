# 📖 Setup Guide — Social Autopost

Step-by-step instructions to get Social Autopost running.

---

## 1. Create Clerk Account (Auth)

Clerk handles user sign-up, sign-in, and session management.

### Steps:

1. Go to [https://clerk.com](https://clerk.com) → Click **"Start Building"**
2. Sign up (free — Google or GitHub)
3. Create a new application:
   - **Name:** Social Autopost (or anything)
   - **Sign-in options:** Enable Email + Google (recommended)
4. Go to **Dashboard → API Keys**
5. Copy these keys:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
```

6. Go to **Dashboard → Webhooks**
   - Click **"Add Endpoint"**
   - **Endpoint URL:** `https://yourdomain.com/api/webhooks/clerk`
   - **Events:** Select `user.created`, `user.updated`, `user.deleted`
   - Copy the **Signing Secret:**

```
CLERK_WEBHOOK_SECRET=whsec_xxxxx
```

7. Paste all 3 keys in your `.env` file

### Free tier limits:
- ✅ Up to 10,000 monthly active users
- ✅ Google, GitHub, email/password auth
- ✅ User management dashboard

---

## 2. Create Supabase Account (Database)

Supabase provides a free Postgres database.

### Steps:

1. Go to [https://supabase.com](https://supabase.com) → Click **"Start your project"**
2. Sign up (free — GitHub recommended)
3. Click **"New Project"**
   - **Name:** social-autopost
   - **Database Password:** Generate a strong password, **save it!**
   - **Region:** Choose closest to your VPS
   - **Plan:** Free
4. Wait ~2 minutes for the project to initialize
5. Go to **Settings → Database**
6. Find **"Connection string"** → Select **"URI"**
7. Copy the connection string and replace `[YOUR-PASSWORD]`:

```
DATABASE_URL="postgresql://postgres:your-saved-password@db.xxxxxxxxxxxx.supabase.co:5432/postgres"
```

8. Paste in your `.env` file

### After adding the URL, run:
```bash
cd social-autopost
npx prisma db push
```

This creates all the tables in your Supabase database.

### Free tier limits:
- ✅ 500MB database storage
- ✅ 2 projects
- ✅ 50,000 monthly active rows
- ✅ Unlimited API requests

---

## 3. Set Up AI Providers

You need at least ONE AI provider. Here are the options (pick one or more):

### Option A: Groq (Recommended — Free & Fast)

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up (free)
3. Go to **API Keys** → Create new key
4. Copy the key:

```
GROQ_API_KEY=gsk_xxxxxxxxxxxxx
```

**Free tier:** Very generous — thousands of requests/day

### Option B: OpenAI (Best Quality)

1. Go to [https://platform.openai.com](https://platform.openai.com)
2. Sign up / Sign in
3. Go to **API Keys** → Create new key
4. Copy the key:

```
OPENAI_API_KEY=sk-xxxxxxxxxxxxx
```

**Free tier:** $5 credit on signup

### Option C: Google AI (Budget Option)

1. Go to [https://aistudio.google.com](https://aistudio.google.com)
2. Sign in with Google
3. Click **"Get API Key"** → Create key
4. Copy:

```
GOOGLE_AI_API_KEY=AIzaSyxxxxxxxxxxxxx
```

**Free tier:** Gemini Flash is free with rate limits

### Option D: Anthropic (Professional Content)

1. Go to [https://console.anthropic.com](https://console.anthropic.com)
2. Sign up
3. Go to **API Keys** → Create key
4. Copy:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
```

**Free tier:** $5 credit on signup

### Option E: Ollama (Free & Private — No API Key)

Ollama runs AI models locally on your server. No API key needed.

```bash
# Install Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Pull a model
ollama pull llama3.1:8b

# It runs on http://localhost:11434
```

Add to `.env`:
```
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama3.1:8b
```

**Cost:** $0 forever (uses your server's CPU/GPU)

---

## 4. Generate Required Secrets

### Cookie Encryption Key:
```bash
openssl rand -hex 32
```
Copy the output:
```
COOKIE_ENCRYPTION_KEY=your-generated-key-here
```

### Engine Secret:
```bash
openssl rand -hex 16
```
Copy the output:
```
ENGINE_SECRET=your-generated-secret-here
```

---

## 5. Complete .env File Example

```bash
# ── App ──
NEXT_PUBLIC_APP_URL=http://yourdomain.com
NODE_ENV=production

# ── Auth (Clerk) ──
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_AaBbCc123456
CLERK_SECRET_KEY=sk_test_AaBbCc123456
CLERK_WEBHOOK_SECRET=whsec_AaBbCc123456

# ── Database (Supabase) ──
DATABASE_URL="postgresql://postgres:MyStr0ngP@ss@db.abcdefghijklmnop.supabase.co:5432/postgres"

# ── AI (pick at least one) ──
GROQ_API_KEY=gsk_AaBbCc123456
# OPENAI_API_KEY=sk-AaBbCc123456
# GOOGLE_AI_API_KEY=AIzaSyAaBbCc123456
# ANTHROPIC_API_KEY=sk-ant-AaBbCc123456

# ── Ollama (optional, for local AI) ──
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama3.1:8b

# ── Engine ──
ENGINE_URL=http://localhost:8001
ENGINE_SECRET=a1b2c3d4e5f67890

# ── Encryption ──
COOKIE_ENCRYPTION_KEY=abcdef1234567890abcdef1234567890abcdef1234567890abcdef
```

---

## 6. Run the Project

### Option A: Docker (Easiest)
```bash
cd social-autopost
docker-compose up -d
```

### Option B: Manual (Development)
```bash
cd social-autopost

# Terminal 1: Next.js
npm install
npx prisma generate
npx prisma db push
npm run dev

# Terminal 2: Python Engine
cd engine
pip install -r requirements.txt
python main.py

# Terminal 3: Ollama (optional)
ollama serve
```

### Option C: VPS Production
```bash
# One-command setup
bash setup.sh

# Then configure
nano /opt/social-autopost/.env

# Push database
cd /opt/social-autopost
npx prisma db push

# Restart
pm2 restart all
```

---

## 7. Connect Your First Social Account

1. Open your app → Go to **Dashboard → Accounts**
2. Click a platform (e.g., X/Twitter)
3. You'll see instructions to export cookies:

### How to Export Cookies:

#### Method 1: Browser Extension (Recommended)
1. Install **"Get cookies.txt LOCALLY"** extension (Chrome/Firefox)
2. Log into the platform (e.g., x.com)
3. Click the extension → Export cookies
4. Convert to JSON format

#### Method 2: Developer Tools
1. Log into the platform
2. Press F12 → Application tab → Cookies
3. Copy each cookie as JSON:
```json
[
  {"name": "auth_token", "value": "xxx", "domain": ".x.com"},
  {"name": "ct0", "value": "xxx", "domain": ".x.com"}
]
```

4. Paste the cookies JSON in the connection flow
5. Click "Save & Connect"

---

## 8. Create Your First AI Post

1. Go to **Dashboard → Compose**
2. Select a platform (e.g., X)
3. Choose a tone (casual, professional, witty, educational)
4. Type what you want to post about:
   > "Write about the latest AI productivity tools"
5. Click **"Generate with AI"**
6. Edit the generated content if needed
7. Click **"Save as Draft"** or set a schedule time

---

## 🆘 Troubleshooting

### "Prisma Client not generated"
```bash
npx prisma generate
```

### "Engine connection refused"
Make sure the Python engine is running:
```bash
cd engine && python main.py
```

### "Camoufox not installed"
```bash
pip install camoufox[geoip]
python -m camoufox fetch
```

### "Clerk webhook not working"
- Make sure your domain is publicly accessible
- Check the webhook URL in Clerk dashboard
- Webhooks only work with HTTPS in production

### "Database connection failed"
- Check your Supabase connection string
- Make sure you replaced `[YOUR-PASSWORD]` with your actual password
- Ensure your IP is allowed (Supabase allows all by default)

---

## 📞 Need Help?

- 🐛 [GitHub Issues](https://github.com/azaharonline24/social-autopost/issues)
- 📖 [Clerk Docs](https://clerk.com/docs)
- 📖 [Supabase Docs](https://supabase.com/docs)
- 📖 [Camoufox Docs](https://camoufox.com)
