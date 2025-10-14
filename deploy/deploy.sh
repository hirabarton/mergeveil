#!/bin/bash

# Mergeveil VPS Deployment Script
# Run this on your Ubuntu VPS

set -e

echo "🚀 Starting Mergeveil deployment..."

# Configuration
DOMAIN="yourdomain.com"
APP_DIR="/var/www/mergeveil"
USER="$USER"

# Create application directory
sudo mkdir -p $APP_DIR
sudo chown $USER:$USER $APP_DIR

# Clone or upload your code
cd $APP_DIR
# git clone https://github.com/yourusername/mergeveil.git .
# OR upload files via SCP/SFTP

echo "📦 Installing backend dependencies..."
cd $APP_DIR/backend
python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn python-multipart

echo "📦 Installing frontend dependencies..."
cd $APP_DIR/frontend
npm install
npm run build

echo "⚙️ Setting up systemd services..."

# Backend service
sudo tee /etc/systemd/system/mergeveil-backend.service > /dev/null <<EOF
[Unit]
Description=Mergeveil Backend API
After=network.target

[Service]
Type=simple
User=$USER
WorkingDirectory=$APP_DIR/backend/app
Environment=PATH=$APP_DIR/backend/venv/bin
ExecStart=$APP_DIR/backend/venv/bin/python working_main.py
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

# Enable and start backend service
sudo systemctl daemon-reload
sudo systemctl enable mergeveil-backend
sudo systemctl start mergeveil-backend

echo "🌐 Setting up Nginx..."

# Nginx configuration
sudo tee /etc/nginx/sites-available/mergeveil > /dev/null <<EOF
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;

    # Frontend (React build)
    location / {
        root $APP_DIR/frontend/build;
        index index.html;
        try_files \$uri \$uri/ /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://127.0.0.1:8004/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    # Handle large file uploads
    client_max_body_size 100M;
}
EOF

# Enable site
sudo ln -sf /etc/nginx/sites-available/mergeveil /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx

echo "🔒 Setting up SSL certificate..."
sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos -m your-email@domain.com

echo "✅ Deployment complete!"
echo "🌍 Your app is now live at: https://$DOMAIN"
echo "📊 Backend API: https://$DOMAIN/api/"

# Show service status
sudo systemctl status mergeveil-backend --no-pager