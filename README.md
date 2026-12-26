# AEGIS — The Autonomous Digital Immune System

<div align="center">

```
     █████╗ ███████╗ ██████╗ ██╗███████╗
    ██╔══██╗██╔════╝██╔════╝ ██║██╔════╝
    ███████║█████╗  ██║  ███╗██║███████╗
    ██╔══██║██╔══╝  ██║   ██║██║╚════██║
    ██║  ██║███████╗╚██████╔╝██║███████║
    ╚═╝  ╚═╝╚══════╝ ╚═════╝ ╚═╝╚══════╝
```

**Continuous Cybersecurity Digital Twin • Autonomous Risk Prioritization • Attack Pathway Simulation**

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-00d4ff?style=for-the-badge)](LICENSE)

*See the threats before they find you.*

</div>

---

## 🛡️ Overview

**AEGIS** is an autonomous cybersecurity operating system and digital immune platform. Rather than acting as a simple vulnerability scanner or password checklist, AEGIS models an individual or organization's complete digital identity as a **living, relationship-based Digital Twin**. 

By continuously correlating authorized credentials, exposed endpoints, SaaS accounts, domain records, and real-world threat telemetry, AEGIS discovers attack paths before cyber adversaries can exploit them.

---

## ⚡ Core Philosophy: The Digital Immune System

Traditional personal cybersecurity is fragmented into point solutions: an antivirus for disk files, a password manager for credentials, and separate breach alert emails.

```
USER ➔ DIGITAL ASSET MODEL ➔ SECURITY EVIDENCE ➔ RELATIONSHIP GRAPH ➔ ATTACK-PATH CONTEXT ➔ RISK PRIORITIZATION ➔ GUIDED REMEDIATION ➔ CONTINUOUS MONITORING
```

1. **Digital Body Model (The Twin)**: Represents devices, email addresses, SaaS accounts, developer repos, and credentials as an interconnected graph.
2. **Threat Recognition (Immune Intelligence)**: Correlates live CVE advisories (NVD/CIRCL), credential disclosures (HIBP), and OSINT scans.
3. **Attack-Path Context**: Predicts multi-stage attack chains (e.g., *Reconnaissance ➔ Leaked Credential ➔ SaaS Stuffing ➔ Lateral Movement*).
4. **Immune Response (Remediation)**: Step-by-step verified playbooks designed to eliminate single points of compromise.
5. **Continuous Surveillance**: Background telemetry tracking changes in public records and dark web indices.

---

## 🖥️ Command Center Modules

AEGIS features a unified command center matching intelligence-grade security consoles:

| # | Module | Route | Purpose |
|---|---|---|---|
| 1 | **Initializing Splash** | `/` (init) | 520-particle vector shield canvas simulation with rotating HUD reticles |
| 2 | **Landing & Telemetry** | `/` (home) | Hero showcase with real-time 3D cyber globe and live global threat feed |
| 3 | **Authentication** | `/login` & `/signup` | Privacy-focused session onboarding with WebAuthn/passkey readiness |
| 4 | **Main Command Dashboard** | `/dashboard` | Executive risk scoring, 30-day telemetry trend graph, and active exposure cards |
| 5 | **Digital Twin Graph** | `/twin` | Radial identity graph connecting the central "You" node to devices, cloud, and email |
| 6 | **Attack Surface Discovery** | `/attack-surface` | OSINT scanning engine mapping domains, open ports, exposed services, and leaked data |
| 7 | **Detected Vulnerabilities** | `/vulnerabilities` | Severity-categorized finding matrix with confidence levels and source provenance |
| 8 | **Attack Simulation Engine** | `/attack-simulation` | 5-stage attack path replay analyzing potential attacker lateral movements |
| 9 | **Threat Intelligence Center**| `/threat-intelligence`| Live threat streams, CIRCL CVE vulnerability feeds, and IOC tracking |
| 10 | **Remediation Engine** | `/remediation` | Actionable mitigation cards with guided modals to immediately reduce risk |
| 11 | **AI Security Copilot** | `/copilot` | Grounded AI assistant that explains specific twin risks and recommends fixes |
| 12 | **Security Reports** | `/reports` | Executive and technical security report generator with JSON and PDF export |

---

## 🎨 Visual Identity & Design System

AEGIS follows an **Iron Man HUD / Intelligence Agency Command Center** visual language:

- **Deep Space Palette**: Deep navy `#060b18` background, elevated surfaces `#0c1426` and `#111d33`, with subtle 1px `#1e3a5f` borders.
- **Electric Accent Colors**:
  - `Electric Cyan` (`#00d4ff`): Primary action and healthy asset nodes
  - `Critical Crimson` (`#ef4444`): High-severity vulnerabilities and compromised credentials
  - `Warning Amber` (`#f59e0b`): Outdated software and weak configuration flags
  - `Verified Emerald` (`#22c55e`): Remediated items and hardened services
  - `Deep Violet` (`#6366f1`): Biometric analysis and identity analytics
- **HUD Micro-Interactions**: Subtle radial scanning sweeps, vector particle shields, glowing graph edges, and monospace telemetry typography.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.18+` or `v20+`
- **npm** or **pnpm**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Driven-Ansh/aegis.git
   cd aegis
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the local development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📦 Production Build & Testing

Verify TypeScript integrity and build for production:

```bash
# Type check with 0 errors
npx tsc --noEmit

# Production Next.js build
npm run build

# Start production server
npm start
```

---

## 🏗️ Architecture & Tech Stack

```
AEGIS Frontend (Next.js 16 App Router)
├── /src/app
│   ├── (public)
│   │   ├── page.tsx               # Splash + Landing Page with 3D Cyber Globe
│   │   ├── login/page.tsx         # Identity Authentication
│   │   └── signup/page.tsx        # Registration
│   ├── (auth)
│   │   ├── dashboard/page.tsx     # Main Security Command Dashboard
│   │   ├── twin/page.tsx          # Radial Digital Twin Graph
│   │   ├── attack-surface/page.tsx# OSINT Attack Surface Discovery
│   │   ├── vulnerabilities/page.tsx # Severity Vulnerability Matrix
│   │   ├── attack-simulation/page.tsx # 5-Step Attack Chain Replay
│   │   ├── threat-intelligence/page.tsx # Real-Time Threat Intelligence
│   │   ├── remediation/page.tsx   # Actionable Guided Remediations
│   │   ├── copilot/page.tsx       # AI Security Copilot Chat
│   │   ├── reports/page.tsx       # Security Report Generation
│   │   └── settings/page.tsx      # Privacy & API Integrations
├── /src/components/layout
│   ├── Sidebar.tsx                # Left Command Navigation
│   ├── TopBar.tsx                 # Global Search & Notification Header
│   └── DashboardShell.tsx         # Unified Authenticated Wrapper
├── /src/lib
│   ├── demo-data.ts               # Structured Telemetry Dataset
│   ├── auth.ts                    # Session & User Profile State
│   └── utils.ts                   # Formatting & Risk Scoring
└── /src/app/globals.css           # Tailwind CSS v4 Theme Tokens
```

### Technologies Used

- **Framework**: [Next.js 16](https://nextjs.org/) (Turbopack, App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Motion & Physics**: [Framer Motion](https://www.framer.com/motion/), HTML5 Canvas 2D Force-Directed Simulation
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Visualizations**: Recharts, Custom Responsive SVG Graph Visualizers

---

## 🔒 Security & Data Provenance

AEGIS strictly upholds user privacy:
- **No Fabricated Findings**: Every finding is attributable to a verifiable provenance source (e.g. Have I Been Pwned, SecurityTrails, CIRCL CVE feed, Google DNS-over-HTTPS).
- **Zero-Knowledge Architecture**: Credentials are never sent unhashed; public records are matched locally where possible.
- **Explicit User Consent**: Device fingerprinting and OSINT lookups require affirmative user consent during onboarding.

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
Built with precision for sovereign digital defense.
</div>
