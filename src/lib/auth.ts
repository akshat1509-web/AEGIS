// Simple localStorage-based auth for prototype
// In production, this would use OAuth + server sessions

export interface AegisUser {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro" | "guardian" | "enterprise";
  avatar?: string;
  createdAt: string;
  twinBuiltAt?: string;
}

const SESSION_KEY = "aegis_session";
const USER_KEY = "aegis_user";

const DEFAULT_USER: AegisUser = {
  id: "usr_001",
  name: "Anshul",
  email: "anshul@example.com",
  plan: "pro",
  createdAt: new Date().toISOString(),
  twinBuiltAt: new Date().toISOString(),
};

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(SESSION_KEY) === "true";
}

export function login(email: string, _password: string): AegisUser {
  const user: AegisUser = {
    ...DEFAULT_USER,
    email,
    name: email.split("@")[0].replace(/[^a-zA-Z]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Anshul",
  };
  localStorage.setItem(SESSION_KEY, "true");
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function signup(name: string, email: string, _password: string): AegisUser {
  const user: AegisUser = {
    ...DEFAULT_USER,
    name,
    email,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, "true");
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  return user;
}

export function logout(): void {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(USER_KEY);
}

export function getUser(): AegisUser {
  if (typeof window === "undefined") return DEFAULT_USER;
  const stored = localStorage.getItem(USER_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as AegisUser;
    } catch {
      return DEFAULT_USER;
    }
  }
  return DEFAULT_USER;
}

export function demoLogin(): AegisUser {
  localStorage.setItem(SESSION_KEY, "true");
  localStorage.setItem(USER_KEY, JSON.stringify(DEFAULT_USER));
  return DEFAULT_USER;
}
