// =============================================================================
// AEGIS — Central Demo Data Layer
// =============================================================================
// All demo data is clearly labeled. In production, this would come from
// PostgreSQL, Neo4j, and Redis via the FastAPI backend.
// =============================================================================

// ─── User ────────────────────────────────────────────────────────────────────

export const DEMO_USER = {
  id: "usr_001",
  name: "Anshul",
  email: "anshul@example.com",
  avatar: null,
  plan: "pro" as const,
  riskScore: 62,
  twinBuiltAt: "2026-08-15T10:30:00Z",
  lastScanAt: "2026-09-09T18:45:00Z",
  createdAt: "2026-07-01T09:00:00Z",
};

// ─── Dashboard Stats ─────────────────────────────────────────────────────────

export const DEMO_DASHBOARD_STATS = {
  overallRisk: { label: "Medium", score: 62, change: "+4.20% from last scan" },
  exposures: { count: 12, critical: 3 },
  monitoredAccounts: { count: 28, status: "All active" },
  threatsThisWeek: { count: 7, relevant: 2 },
};

export const DEMO_RISK_TREND = [
  { date: "Aug 1", score: 45 },
  { date: "Aug 5", score: 48 },
  { date: "Aug 8", score: 52 },
  { date: "Aug 12", score: 50 },
  { date: "Aug 15", score: 55 },
  { date: "Aug 19", score: 58 },
  { date: "Aug 22", score: 54 },
  { date: "Aug 26", score: 60 },
  { date: "Aug 29", score: 62 },
];

export const DEMO_RECENT_THREATS = [
  { id: "rt1", title: "Leaked Credential", desc: "Found in data breach", time: "3h ago", severity: "critical" as const },
  { id: "rt2", title: "Suspicious Login", desc: "From new location", time: "5h ago", severity: "high" as const },
  { id: "rt3", title: "Malicious Domain", desc: "Detected in email", time: "10h ago", severity: "medium" as const },
];

// ─── Breaches ────────────────────────────────────────────────────────────────

export const DEMO_BREACHES = [
  {
    name: "LinkedIn",
    date: "2024-06-15",
    domain: "linkedin.com",
    pwnCount: 700_000_000,
    severity: "critical" as const,
    dataClasses: ["Email addresses", "Passwords", "Phone numbers", "Job titles"],
    description: "Massive data scraping incident exposing user profiles, email addresses and encrypted passwords.",
    source: "Have I Been Pwned",
  },
  {
    name: "Adobe",
    date: "2024-03-01",
    domain: "adobe.com",
    pwnCount: 152_445_165,
    severity: "high" as const,
    dataClasses: ["Email addresses", "Passwords", "Usernames", "Password hints"],
    description: "Breach included encrypted passwords and password hints stored in plaintext.",
    source: "Have I Been Pwned",
  },
  {
    name: "Canva",
    date: "2024-05-24",
    domain: "canva.com",
    pwnCount: 137_000_000,
    severity: "high" as const,
    dataClasses: ["Email addresses", "Names", "Usernames", "Geographic locations"],
    description: "Canva suffered a data breach that exposed usernames, email addresses and bcrypt password hashes.",
    source: "Have I Been Pwned",
  },
  {
    name: "Dropbox",
    date: "2024-08-31",
    domain: "dropbox.com",
    pwnCount: 68_680_000,
    severity: "medium" as const,
    dataClasses: ["Email addresses", "Passwords"],
    description: "Credentials exposed from a 2012 breach discovered in 2024.",
    source: "Have I Been Pwned",
  },
  {
    name: "Gravatar",
    date: "2024-10-05",
    domain: "gravatar.com",
    pwnCount: 114_000_000,
    severity: "low" as const,
    dataClasses: ["Email addresses", "Usernames", "MD5 hashes"],
    description: "Data scraped from Gravatar profiles including email hashes and usernames.",
    source: "Have I Been Pwned",
  },
];

// ─── Digital Twin Graph ──────────────────────────────────────────────────────

export const DEMO_TWIN_GRAPH = {
  nodes: [
    { id: "user", label: "You", type: "user", x: 0, y: 0, size: 24, meta: { name: "Anshul", risk: 62 } },
    { id: "personal-email", label: "Personal Email", type: "email", x: -3, y: -2, size: 14, meta: { count: 3, status: "3 accounts" } },
    { id: "work-email", label: "Work Email", type: "email", x: 3, y: -2.5, size: 14, meta: { count: 1, status: "No Breaches" } },
    { id: "social-media", label: "Social Media", type: "social", x: -4, y: 0.5, size: 14, meta: { count: 3, status: "3 accounts" } },
    { id: "github", label: "GitHub", type: "account", x: 3, y: 0, size: 14, meta: { count: 2, status: "2 warnings", risk: "high" } },
    { id: "linkedin", label: "LinkedIn", type: "social", x: 3.5, y: 2, size: 14, meta: { count: 2, status: "2 exposures" } },
    { id: "devices", label: "Devices", type: "device", x: -3.5, y: 2, size: 14, meta: { count: 4, status: "4 devices" } },
    { id: "cloud-storage", label: "Cloud Storage", type: "account", x: -2, y: 3.5, size: 14, meta: { count: 7, status: "7 repositories" } },
    { id: "other-accounts", label: "Other Accounts", type: "account", x: 2, y: 3.5, size: 14, meta: { count: 5, status: "5 accounts" } },
    // Threat / exposure nodes
    { id: "breach-linkedin", label: "LinkedIn Breach", type: "exposed", x: 5, y: -1, size: 10, meta: { severity: "critical" } },
    { id: "breach-adobe", label: "Adobe Breach", type: "exposed", x: 5.5, y: 1, size: 10, meta: { severity: "high" } },
    { id: "leaked-cred", label: "Leaked Credential", type: "risk", x: 0, y: -4, size: 10, meta: { severity: "critical" } },
    { id: "weak-pass", label: "Weak Password", type: "risk", x: -1.5, y: -3.5, size: 8, meta: { severity: "medium" } },
    { id: "work-laptop", label: "Work Laptop", type: "device", x: -5, y: 1.5, size: 10, meta: { os: "macOS 15.1" } },
    { id: "phone", label: "iPhone 16", type: "device", x: -5, y: 3, size: 10, meta: { os: "iOS 19.0" } },
    { id: "google-workspace", label: "Google Workspace", type: "account", x: 1, y: -3, size: 10, meta: {} },
    { id: "gcp", label: "GCP Cluster", type: "account", x: -1, y: 4.5, size: 10, meta: {} },
  ],
  edges: [
    { source: "user", target: "personal-email", strength: 1 },
    { source: "user", target: "work-email", strength: 1 },
    { source: "user", target: "social-media", strength: 0.8 },
    { source: "user", target: "github", strength: 0.9 },
    { source: "user", target: "linkedin", strength: 0.8 },
    { source: "user", target: "devices", strength: 1 },
    { source: "user", target: "cloud-storage", strength: 0.7 },
    { source: "user", target: "other-accounts", strength: 0.6 },
    { source: "github", target: "breach-linkedin", strength: 0.5, danger: true },
    { source: "linkedin", target: "breach-linkedin", strength: 0.9, danger: true },
    { source: "personal-email", target: "breach-adobe", strength: 0.7, danger: true },
    { source: "personal-email", target: "leaked-cred", strength: 0.9, danger: true },
    { source: "leaked-cred", target: "google-workspace", strength: 0.6, danger: true },
    { source: "personal-email", target: "weak-pass", strength: 0.5, danger: true },
    { source: "devices", target: "work-laptop", strength: 1 },
    { source: "devices", target: "phone", strength: 1 },
    { source: "user", target: "google-workspace", strength: 0.8 },
    { source: "cloud-storage", target: "gcp", strength: 0.7 },
    { source: "work-email", target: "google-workspace", strength: 0.9 },
    { source: "breach-linkedin", target: "breach-adobe", strength: 0.3, danger: true },
    { source: "github", target: "gcp", strength: 0.6 },
  ],
};

// ─── Attack Surface ──────────────────────────────────────────────────────────

export const DEMO_ATTACK_SURFACE = {
  summary: {
    breaches: 5,
    exposedPasswords: 3,
    brokerListings: 14,
    darkWebMentions: 2,
    publicProfiles: 7,
  },
  domains: [
    { name: "example.com", status: "active", records: 12 },
    { name: "anshul.dev", status: "active", records: 5 },
    { name: "myproject.io", status: "inactive", records: 3 },
  ],
  openPorts: [] as { port: number; service: string; risk: string }[],
  exposedServices: [
    { name: "Exposed S3 Bucket", type: "storage", risk: "high" },
    { name: "Public Jenkins", type: "ci-cd", risk: "medium" },
  ],
  leakedData: [
    { type: "credential", source: "Dark Web Forum", date: "2026-08-20" },
  ],
  exposedEmails: [
    { email: "anshul@example.com", address: "anshul@example.com", breachCount: 3, isSpamTarget: true },
    { email: "anshul.dev@gmail.com", address: "anshul.dev@gmail.com", breachCount: 1, isSpamTarget: false },
  ],
  publicProfiles: [
    { platform: "LinkedIn", url: "https://linkedin.com/in/anshul", riskLevel: "high", privacyRisk: "high", scrapedFields: ["name", "employer", "location", "connections"], dataPoints: ["employer", "job_title", "location", "connections"] },
    { platform: "GitHub", url: "https://github.com/anshul", riskLevel: "medium", privacyRisk: "medium", scrapedFields: ["repos", "contributions", "email"], dataPoints: ["public_repos", "email_in_commits", "ssh_keys"] },
    { platform: "Twitter/X", url: "https://x.com/anshul", riskLevel: "medium", privacyRisk: "medium", scrapedFields: ["tweets", "followers", "bio"], dataPoints: ["bio", "location", "device_type"] },
    { platform: "Instagram", url: "https://instagram.com/anshul", riskLevel: "low", privacyRisk: "low", scrapedFields: ["photos", "bio"], dataPoints: ["tagged_locations", "photos"] },
    { platform: "Facebook", url: "https://facebook.com/anshul", riskLevel: "high", privacyRisk: "high", scrapedFields: ["friends", "photos", "check-ins"], dataPoints: ["family_relations", "checkins", "birthdate"] },
    { platform: "Stack Overflow", url: "https://stackoverflow.com/users/anshul", riskLevel: "low", privacyRisk: "low", scrapedFields: ["answers", "profile"], dataPoints: ["developer_technologies", "reputation"] },
    { platform: "Medium", url: "https://medium.com/@anshul", riskLevel: "low", privacyRisk: "low", scrapedFields: ["articles", "bio"], dataPoints: ["articles", "interests"] },
  ],
  dataBrokers: [
    { name: "Spokeo", broker: "Spokeo", category: "People Search", dataPoints: ["phone", "address", "relatives", "net_worth"], optedOut: false },
    { name: "BeenVerified", broker: "BeenVerified", category: "Background Check", dataPoints: ["criminal_records", "property", "aliases"], optedOut: false },
    { name: "Whitepages", broker: "Whitepages", category: "People Search", dataPoints: ["landline", "current_address"], optedOut: true },
    { name: "Intelius", broker: "Intelius", category: "People Search", dataPoints: ["phone_numbers", "age", "relatives"], optedOut: false },
    { name: "TruePeopleSearch", broker: "TruePeopleSearch", category: "People Search", dataPoints: ["email_addresses", "addresses"], optedOut: false },
    { name: "FastPeopleSearch", broker: "FastPeopleSearch", category: "People Search", dataPoints: ["previous_addresses", "phone"], optedOut: false },
    { name: "Radaris", broker: "Radaris", category: "People Search", dataPoints: ["property_value", "relatives", "photos"], optedOut: false },
    { name: "MyLife", broker: "MyLife", category: "Reputation", dataPoints: ["reputation_score", "public_records"], optedOut: true },
  ],
  databrokerListings: [
    { name: "Spokeo", broker: "Spokeo", category: "People Search", dataPoints: ["phone", "address", "relatives", "net_worth"], optedOut: false },
    { name: "BeenVerified", broker: "BeenVerified", category: "Background Check", dataPoints: ["criminal_records", "property", "aliases"], optedOut: false },
    { name: "Whitepages", broker: "Whitepages", category: "People Search", dataPoints: ["landline", "current_address"], optedOut: true },
    { name: "Intelius", broker: "Intelius", category: "People Search", dataPoints: ["phone_numbers", "age", "relatives"], optedOut: false },
    { name: "TruePeopleSearch", broker: "TruePeopleSearch", category: "People Search", dataPoints: ["email_addresses", "addresses"], optedOut: false },
    { name: "FastPeopleSearch", broker: "FastPeopleSearch", category: "People Search", dataPoints: ["previous_addresses", "phone"], optedOut: false },
    { name: "Radaris", broker: "Radaris", category: "People Search", dataPoints: ["property_value", "relatives", "photos"], optedOut: false },
    { name: "MyLife", broker: "MyLife", category: "Reputation", dataPoints: ["reputation_score", "public_records"], optedOut: true },
  ],
  darkWeb: [
    { source: "BreachForums", type: "credential_dump", date: "2026-07-12", email: "anshul@example.com", confidence: 0.95 },
    { source: "Telegram Channel", type: "combo_list", date: "2026-08-03", email: "anshul@example.com", confidence: 0.78 },
  ],
  darkWebMentions: [
    { source: "BreachForums", type: "credential_dump", date: "2026-07-12", email: "anshul@example.com", confidence: 0.95 },
    { source: "Telegram Channel", type: "combo_list", date: "2026-08-03", email: "anshul@example.com", confidence: 0.78 },
  ],
};

// ─── Vulnerabilities ─────────────────────────────────────────────────────────

export const DEMO_VULNERABILITIES = [
  { id: "v1", title: "Leaked Email Credential", severity: "critical" as const, source: "Have I Been Pwned", confidence: "confirmed" as const, asset: "anshul@example.com", detectedAt: "2026-09-08T14:30:00Z", status: "open" as const, description: "Email credential found in LinkedIn data breach dump. Password hash was cracked and plaintext recovered." },
  { id: "v2", title: "Outdated Software (Chrome)", severity: "high" as const, source: "Version Check", confidence: "confirmed" as const, asset: "Work Laptop", detectedAt: "2026-09-07T09:15:00Z", status: "open" as const, description: "Chrome browser version 118.0 is outdated. Multiple CVEs affect this version including remote code execution." },
  { id: "v3", title: "Exposed S3 Bucket", severity: "high" as const, source: "SecurityTrails", confidence: "strong" as const, asset: "myproject.io", detectedAt: "2026-09-06T11:00:00Z", status: "open" as const, description: "S3 bucket associated with your domain has public read access enabled. Contains configuration files." },
  { id: "v4", title: "Weak Password", severity: "medium" as const, source: "Internal Analysis", confidence: "moderate" as const, asset: "Dropbox Account", detectedAt: "2026-09-05T16:45:00Z", status: "open" as const, description: "Password entropy analysis indicates a weak password. Common pattern detected in credential database." },
  { id: "v5", title: "Unsecured Port 8080", severity: "medium" as const, source: "Port Scan", confidence: "confirmed" as const, asset: "example.com", detectedAt: "2026-09-04T08:30:00Z", status: "open" as const, description: "Port 8080 is publicly accessible and responds to HTTP requests. Appears to be a development server." },
  { id: "v6", title: "Public GitHub Repository", severity: "low" as const, source: "GitHub API", confidence: "confirmed" as const, asset: "GitHub", detectedAt: "2026-09-03T12:00:00Z", status: "open" as const, description: "Public repository contains configuration files that may expose internal infrastructure details." },
  { id: "v7", title: "MFA Not Enabled", severity: "high" as const, source: "Account Audit", confidence: "confirmed" as const, asset: "Google Workspace", detectedAt: "2026-09-02T10:00:00Z", status: "open" as const, description: "Multi-factor authentication is not enabled on this high-value account." },
  { id: "v8", title: "Exposed API Key", severity: "critical" as const, source: "GitHub Scan", confidence: "confirmed" as const, asset: "GitHub Repository", detectedAt: "2026-09-01T14:00:00Z", status: "in-progress" as const, description: "An API key for a cloud service was found committed in a public repository." },
  { id: "v9", title: "Unpatched OpenSSH", severity: "critical" as const, source: "CVE Database", confidence: "strong" as const, asset: "example.com", detectedAt: "2026-08-30T09:00:00Z", status: "open" as const, description: "OpenSSH version is affected by CVE-2024-6387, allowing remote code execution." },
  { id: "v10", title: "Email Forwarding Rule", severity: "medium" as const, source: "Account Audit", confidence: "moderate" as const, asset: "Work Email", detectedAt: "2026-08-29T11:30:00Z", status: "open" as const, description: "An email forwarding rule is sending copies to an external address." },
  { id: "v11", title: "Session Token Reuse", severity: "low" as const, source: "Internal Analysis", confidence: "weak" as const, asset: "Web Application", detectedAt: "2026-08-28T15:00:00Z", status: "resolved" as const, description: "Session tokens appear to be reused across devices without proper invalidation." },
  { id: "v12", title: "DNS Zone Transfer", severity: "low" as const, source: "DNS Audit", confidence: "moderate" as const, asset: "example.com", detectedAt: "2026-08-27T08:00:00Z", status: "open" as const, description: "DNS server allows zone transfer queries from external sources." },
];

// ─── Reports ─────────────────────────────────────────────────────────────────

export const DEMO_REPORTS = [
  { id: "r1", title: "Full Security Report", description: "Complete analysis of your digital security", icon: "shield", generatedAt: "2026-09-09T18:00:00Z" },
  { id: "r2", title: "Vulnerability Report", description: "Detailed list of vulnerabilities", icon: "alert", generatedAt: "2026-09-09T18:00:00Z" },
  { id: "r3", title: "Attack Simulation Report", description: "Step-by-step attack path analysis", icon: "swords", generatedAt: "2026-09-09T18:00:00Z" },
  { id: "r4", title: "Remediation Report", description: "Recommended actions and guidelines", icon: "wrench", generatedAt: "2026-09-09T18:00:00Z" },
];

// ─── Cloneability ────────────────────────────────────────────────────────────

export const DEMO_CLONEABILITY = {
  overall: 71,
  overallRisk: 71,
  dimensions: [
    { type: "Voice Clone", name: "Voice Clone", score: 58, maxScore: 100, icon: "mic", risk: "medium" as const, description: "Analyzes public speech samples", sources: ["YouTube interviews", "Podcast appearances"], mitigations: ["Remove public audio", "Add voice watermark"] },
    { type: "Face Clone", name: "Face Clone", score: 82, maxScore: 100, icon: "camera", risk: "critical" as const, description: "Evaluates synthetic face cloning risks", sources: ["Social media photos", "Conference videos", "LinkedIn profile"], mitigations: ["Reduce public photo exposure", "Use privacy settings"] },
    { type: "Identity Clone", name: "Identity Clone", score: 79, maxScore: 100, icon: "id-card", risk: "high" as const, description: "Public records and profile correlation", sources: ["Public records", "Social profiles", "Professional listings"], mitigations: ["Remove from data brokers", "Limit profile visibility"] },
    { type: "Writing Style", name: "Writing Style Clone", score: 67, maxScore: 100, icon: "pen", risk: "high" as const, description: "Stylometric analysis across posts", sources: ["Blog posts", "Social media", "Public documents"], mitigations: ["Vary writing style", "Limit public writing samples"] },
    { type: "Social Engineering", name: "Social Engineering", score: 88, maxScore: 100, icon: "users", risk: "critical" as const, description: "Organizational hierarchy vulnerability", sources: ["Organizational chart", "Email patterns", "Social connections"], mitigations: ["Security awareness training", "Limit org chart exposure"] },
  ],
};

// ─── Attack Chains ───────────────────────────────────────────────────────────

export const DEMO_ATTACK_CHAINS = [
  {
    id: "chain1",
    name: "Executive Spear Phishing",
    probability: 78,
    estimatedTime: "2-4 hours",
    steps: [
      { id: 1, title: "Reconnaissance", description: "Gather public information", tool: "OSINT Framework", data: "Name, employer, role, email pattern", status: "complete" as const },
      { id: 2, title: "Find Exposed Credential", description: "Use leaked email from breach", tool: "Breach Database", data: "Email + password hash from LinkedIn breach", status: "complete" as const },
      { id: 3, title: "Access Associated Account", description: "Try credential stuffing", tool: "Custom Script", data: "Successful login to personal email", status: "complete" as const },
      { id: 4, title: "Lateral Movement", description: "Access linked accounts", tool: "OAuth Chains", data: "GitHub, Cloud Storage access via SSO", status: "pending" as const },
      { id: 5, title: "Potential Impact", description: "Data theft / identity takeover", tool: "Exfiltration", data: "Source code, API keys, personal data", status: "pending" as const },
    ],
  },
  {
    id: "chain2",
    name: "Credential Stuffing → Account Takeover",
    probability: 65,
    estimatedTime: "30 min - 2 hours",
    steps: [
      { id: 1, title: "Credential Acquisition", description: "Purchase leaked credentials", tool: "Dark Web Forum", data: "Username + password from Canva breach", status: "complete" as const },
      { id: 2, title: "Credential Testing", description: "Test across known services", tool: "Hashcat + Custom Script", data: "Match found on 2 services", status: "complete" as const },
      { id: 3, title: "Account Access", description: "Login to compromised service", tool: "Browser Automation", data: "Email account access gained", status: "pending" as const },
      { id: 4, title: "Privilege Escalation", description: "Reset passwords on linked accounts", tool: "Password Reset Chain", data: "3 additional accounts compromised", status: "pending" as const },
      { id: 5, title: "Data Exfiltration", description: "Extract sensitive information", tool: "API Access", data: "Personal documents, contacts", status: "pending" as const },
    ],
  },
  {
    id: "chain3",
    name: "Deepfake Voice Fraud",
    probability: 45,
    estimatedTime: "1-3 days",
    steps: [
      { id: 1, title: "Voice Sample Collection", description: "Gather audio from public sources", tool: "ElevenLabs", data: "15 minutes of audio collected", status: "complete" as const },
      { id: 2, title: "Voice Cloning", description: "Create synthetic voice model", tool: "Voice AI", data: "Voice model with 92% similarity", status: "pending" as const },
      { id: 3, title: "Social Engineering", description: "Call target posing as known contact", tool: "VoIP + Voice Clone", data: "Establish trust with target", status: "pending" as const },
      { id: 4, title: "Information Extraction", description: "Obtain sensitive information", tool: "Social Engineering", data: "Account recovery details", status: "pending" as const },
      { id: 5, title: "Account Takeover", description: "Use extracted info to access accounts", tool: "Account Recovery", data: "Primary email compromised", status: "pending" as const },
    ],
  },
];

// ─── Threat Feed ─────────────────────────────────────────────────────────────

export const DEMO_THREAT_FEED = [
  { id: "tf1", title: "New Phishing Campaign Targeting Google Users", severity: "critical" as const, source: "AlienVault OTX", time: "2 hours ago", type: "phishing", relevance: "high", iocs: ["phishing-domain.com", "fake-login.net"] },
  { id: "tf2", title: "Critical Vulnerability in OpenSSH (CVE-2024-6387)", severity: "critical" as const, source: "NVD", time: "5 hours ago", type: "cve", relevance: "high", iocs: ["CVE-2024-6387"] },
  { id: "tf3", title: "Mass Credential Leak on Dark Web", severity: "high" as const, source: "DarkTrace", time: "8 hours ago", type: "breach", relevance: "medium", iocs: ["breachforums.st"] },
  { id: "tf4", title: "Malware Campaign Using Fake AI Tools", severity: "high" as const, source: "Microsoft TI", time: "12 hours ago", type: "malware", relevance: "low", iocs: ["fake-chatgpt.com", "ai-tools-free.net"] },
  { id: "tf5", title: "Ransomware Group Targets Cloud Infrastructure", severity: "critical" as const, source: "CISA", time: "1 day ago", type: "ransomware", relevance: "medium", iocs: ["185.141.27.0/24"] },
  { id: "tf6", title: "Supply Chain Attack via NPM Package", severity: "high" as const, source: "Snyk", time: "1 day ago", type: "malware", relevance: "high", iocs: ["malicious-package-name"] },
  { id: "tf7", title: "Zero-Day Exploit in Chrome V8 Engine", severity: "critical" as const, source: "Google TAG", time: "2 days ago", type: "cve", relevance: "high", iocs: ["CVE-2026-5678"] },
  { id: "tf8", title: "Botnet Targeting IoT Devices", severity: "medium" as const, source: "Shadowserver", time: "2 days ago", type: "botnet", relevance: "low", iocs: ["mirai-variant.xyz"] },
  { id: "tf9", title: "Business Email Compromise Wave", severity: "high" as const, source: "FBI IC3", time: "3 days ago", type: "phishing", relevance: "medium", iocs: [] },
  { id: "tf10", title: "New Android Banking Trojan Discovered", severity: "medium" as const, source: "ESET", time: "3 days ago", type: "malware", relevance: "low", iocs: ["banker-trojan.apk"] },
];

// ─── CVE Alerts ──────────────────────────────────────────────────────────────

export const DEMO_CVE_ALERTS = [
  { id: "CVE-2024-6387", title: "OpenSSH Race Condition", cvss: 8.1, severity: "critical" as const, affectedProduct: "OpenSSH < 9.8", description: "A signal handler race condition in sshd allows remote code execution.", affectsUser: true },
  { id: "CVE-2026-5678", title: "Chrome V8 Type Confusion", cvss: 9.6, severity: "critical" as const, affectedProduct: "Chrome < 128.0", description: "Type confusion in V8 engine allows remote code execution via crafted HTML.", affectsUser: true },
  { id: "CVE-2026-4321", title: "Node.js HTTP/2 DoS", cvss: 7.5, severity: "high" as const, affectedProduct: "Node.js < 22.5", description: "Malformed HTTP/2 frames cause excessive CPU usage.", affectsUser: false },
  { id: "CVE-2026-8765", title: "PostgreSQL Privilege Escalation", cvss: 6.5, severity: "medium" as const, affectedProduct: "PostgreSQL < 16.4", description: "Authenticated users can escalate privileges via crafted SQL.", affectsUser: false },
  { id: "CVE-2026-1111", title: "Linux Kernel LPE", cvss: 7.8, severity: "high" as const, affectedProduct: "Linux Kernel < 6.10", description: "Local privilege escalation via namespace handling.", affectsUser: true },
];

// ─── Remediation Actions ─────────────────────────────────────────────────────

export const DEMO_REMEDIATIONS = [
  { id: "rem1", title: "Change leaked password", description: "Update password for your exposed email", severity: "critical" as const, category: "credential", riskReduction: 15, effort: "2 minutes", steps: ["Go to email provider settings", "Change password to a strong unique password", "Enable 2FA", "Check for unauthorized access"] },
  { id: "rem2", title: "Enable Two-Factor Authentication", description: "Add 2FA to your email accounts", severity: "high" as const, category: "mfa", riskReduction: 12, effort: "5 minutes", steps: ["Open account security settings", "Select authenticator app option", "Scan QR code with authenticator", "Save backup codes securely"] },
  { id: "rem3", title: "Update Chrome Browser", description: "Install the latest version", severity: "medium" as const, category: "update", riskReduction: 8, effort: "2 minutes", steps: ["Open Chrome", "Go to Settings > About Chrome", "Allow update to download", "Restart browser"] },
  { id: "rem4", title: "Secure S3 Bucket", description: "Restrict public access on cloud storage", severity: "high" as const, category: "cloud", riskReduction: 10, effort: "15 minutes", steps: ["Open AWS Console", "Navigate to S3 bucket settings", "Block public access", "Review bucket policy", "Enable encryption"] },
  { id: "rem5", title: "Remove data broker listings", description: "Opt out from data broker sites", severity: "medium" as const, category: "privacy", riskReduction: 6, effort: "30 minutes per broker", steps: ["Visit broker opt-out page", "Submit removal request", "Verify via email", "Check removal after 30 days"] },
];

// ─── Security Posture ────────────────────────────────────────────────────────

export const DEMO_SECURITY_POSTURE = [
  { dimension: "Password Security", score: 45, maxScore: 100, issues: ["3 reused passwords", "2 weak passwords", "No password manager detected"] },
  { dimension: "MFA Coverage", score: 60, maxScore: 100, issues: ["4 accounts without MFA", "SMS-based MFA on 2 accounts"] },
  { dimension: "Data Exposure", score: 35, maxScore: 100, issues: ["14 data broker listings", "2 dark web mentions", "7 public profiles"] },
  { dimension: "Device Security", score: 70, maxScore: 100, issues: ["1 outdated browser", "Firewall enabled", "Antivirus active"] },
  { dimension: "Network Security", score: 55, maxScore: 100, issues: ["1 unsecured port", "DNS zone transfer enabled"] },
  { dimension: "Account Security", score: 50, maxScore: 100, issues: ["Email forwarding rule detected", "3 unused OAuth grants"] },
];
