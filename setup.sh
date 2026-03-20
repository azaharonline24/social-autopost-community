#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════
# Social Autopost — VPS Setup Script
# ═══════════════════════════════════════════════════════
# Run this on a fresh VPS to set up everything.
# Tested on Ubuntu 22.04 / Debian 12

set -e

echo "🚀 Social Autopost — VPS Setup"
echo "================================"

# Check if running as root
if [ "$EUID" -ne 0 ]; then
  echo "Please run as root (sudo bash setup.sh)"
  exit 1
fi

# ── System Updates ──
echo ""
echo "📦 Updating system packages..."
apt-get update -qq
apt-get upgrade -y -qq

# ── Install Dependencies ──
echo ""
echo "🔧 Installing dependencies..."
apt-get install -y -qq \
  curl \
  wget \
  git \
  nginx \
  certbot \
  python3-certbot-nginx \
  build-essential

# ── Node.js 20 ──
echo ""
echo "📗 Installing Node.js 20..."
if ! command -v node &> /dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y -qq nodejs
fi
echo "Node.js $(node --version) installed"

# ── Python 3.11 ──
echo ""
echo "🐍 Installing Python 3.11..."
if ! command -v python3.11 &> /dev/null; then
  apt-get install -y -qq python3.11 python3.11-venv python3-pip
fi
echo "Python $(python3 --version) installed"

# ── PM2 ──
echo ""
echo "⚙️ Installing PM2..."
if ! command -v pm2 &> /dev/null; then
  npm install -g pm2
fi
echo "PM2 installed"

# ── Clone Project ──
echo ""
echo "📂 Cloning project..."
if [ ! -d "/opt/social-autopost" ]; then
  git clone https://github.com/azaharonline24/social-autopost.git /opt/social-autopost
else
  echo "Project already exists, pulling latest..."
  cd /opt/social-autopost && git pull
fi

cd /opt/social-autopost

# ── Install Node Dependencies ──
echo ""
echo "📦 Installing Node dependencies..."
npm install

# ── Install Python Dependencies ──
echo ""
echo "🐍 Installing Python dependencies..."
cd engine
pip install -r requirements.txt
cd ..

# ── Generate Prisma Client ──
echo ""
echo "🗄️ Generating Prisma client..."
npx prisma generate

# ── Environment Setup ──
echo ""
echo "⚙️ Setting up environment..."
if [ ! -f ".env" ]; then
  cp .env.example .env
  echo ""
  echo "⚠️  IMPORTANT: Edit .env with your actual keys:"
  echo "   nano /opt/social-autopost/.env"
  echo ""
  echo "   Required: CLERK keys, DATABASE_URL, ENGINE_SECRET"
  echo ""
fi

# ── Build ──
echo ""
echo "🏗️ Building Next.js app..."
npm run build

# ── Nginx Config ──
echo ""
echo "🌐 Setting up Nginx..."
cat > /etc/nginx/sites-available/social-autopost << 'EOF'
server {
    listen 80;
    server_name _;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }

    location /engine/ {
        proxy_pass http://localhost:8001/;
        proxy_set_header Host $host;
    }

    client_max_body_size 10M;
}
EOF

ln -sf /etc/nginx/sites-available/social-autopost /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx

# ── PM2 Setup ──
echo ""
echo "🚀 Starting services with PM2..."
pm2 start ecosystem.config.js
pm2 save
pm2 startup systemd -u root --hp /root 2>/dev/null || true

echo ""
echo "================================"
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Edit .env:  nano /opt/social-autopost/.env"
echo "  2. Run DB:     cd /opt/social-autopost && npx prisma db push"
echo "  3. Restart:    pm2 restart all"
echo "  4. SSL:        certbot --nginx -d yourdomain.com"
echo ""
echo "Services:"
echo "  Web:     http://YOUR_IP:3000"
echo "  Engine:  http://YOUR_IP:8001"
echo "  Nginx:   http://YOUR_IP"
echo ""
echo "PM2 status: pm2 status"
echo "PM2 logs:   pm2 logs"
echo "================================"
