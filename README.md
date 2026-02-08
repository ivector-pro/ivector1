# I-VECTOR SOC Simulator Frontend

Premium cyber-security themed SOC Simulator frontend built with Next.js 14.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Backend URL
Create `.env.local` file:
```bash
COLAB_BACKEND_URL=https://your-ngrok-url.ngrok-free.app
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deploy to Vercel

### Option A: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
```

### Option B: GitHub Integration
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" → Import your repository
4. Add environment variable:
   - **Name**: `COLAB_BACKEND_URL`
   - **Value**: Your ngrok URL
5. Click "Deploy"

### Environment Variables
| Variable | Description | Required |
|----------|-------------|----------|
| `COLAB_BACKEND_URL` | Your Colab backend ngrok URL | Yes |

---

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # Login, Register pages
│   │   ├── (dashboard)/        # All SOC tool pages
│   │   │   ├── command-center/ # Main dashboard
│   │   │   ├── siem/           # SIEM logs
│   │   │   ├── edr/            # EDR console
│   │   │   ├── firewall/       # Firewall rules
│   │   │   ├── ids-ips/        # IDS/IPS alerts
│   │   │   ├── threat-intel/   # Threat intelligence
│   │   │   ├── network/        # Network analysis
│   │   │   ├── email-security/ # Email gateway
│   │   │   ├── sandbox/        # Malware sandbox
│   │   │   ├── terminal/       # Terminal emulator
│   │   │   ├── soar/           # SOAR playbooks
│   │   │   ├── ticketing/      # Case management
│   │   │   ├── iam/            # IAM/Active Directory
│   │   │   ├── dlp/            # Data Loss Prevention
│   │   │   ├── vulnerabilities/# CVE scanner
│   │   │   ├── cloud-security/ # Cloud monitoring
│   │   │   ├── scenarios/      # Training scenarios
│   │   │   ├── leaderboard/    # Rankings
│   │   │   ├── settings/       # User settings
│   │   │   └── help/           # Help & docs
│   │   ├── api/                # API routes
│   │   └── page.js             # Landing page
│   ├── components/
│   │   ├── shared/             # Reusable UI components
│   │   ├── landing/            # Landing page sections
│   │   ├── auth/               # Auth components
│   │   └── soc/                # SOC layout components
│   ├── lib/                    # Utilities, API client
│   └── stores/                 # Zustand state stores
├── public/                     # Static assets
├── .env.local                  # Environment variables
├── next.config.js              # Next.js config
├── vercel.json                 # Vercel config
└── package.json
```

---

## ✨ Features

### SOC Tools (20+ Simulated)
- **SIEM** - Log analysis and correlation
- **EDR** - Endpoint detection and response
- **Firewall** - Rules and traffic management
- **IDS/IPS** - Intrusion detection
- **SOAR** - Automated playbooks
- **Threat Intel** - IOC and MITRE ATT&CK
- **Email Security** - Phishing analysis
- **Sandbox** - Malware detonation
- **Terminal** - Command-line interface
- **Ticketing** - Case management
- **IAM** - Identity management
- **DLP** - Data loss prevention
- **Vulnerability Scanner** - CVE tracking
- **Cloud Security** - AWS/GCP monitoring

### Training & Gamification
- AI-generated incident scenarios
- Real-time investigation interface
- AI-powered evaluation and coaching
- Leaderboard with rankings and badges

### Design
- 🎨 Premium cyber-security dark theme
- 🌟 Neon accents and glassmorphism
- 📱 Fully responsive design
- ⚡ Smooth animations

---

## 🔧 Configuration

### API Proxy
All `/api/proxy/*` requests are forwarded to your Colab backend. Configure the backend URL in Settings → API Config.

### Authentication
JWT-based authentication. Tokens are stored in localStorage and automatically attached to API requests.

### Demo Credentials
For testing without a backend:
- Email: `demo@ivector.com`
- Password: `demo123`

---

## 📝 License

MIT License - See LICENSE file for details.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

Built with ❤️ for cybersecurity education
