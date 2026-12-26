"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, Eye, EyeOff } from "lucide-react";
import { signup, demoLogin } from "@/lib/auth";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("Anshul");
  const [email, setEmail] = useState("anshul@example.com");
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      signup(name, email, password);
      router.push("/onboarding");
    }, 400);
  };

  const handleSocialSignup = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      demoLogin();
      router.push("/onboarding");
    }, 400);
  };

  return (
    <div className="min-h-screen bg-aegis-bg flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 aegis-grid-bg opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-aegis-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-aegis-surface border border-aegis-border rounded-2xl p-8 shadow-2xl relative z-10">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#0e213d] border border-aegis-cyan/30 flex items-center justify-center mb-3 shadow-[0_0_25px_rgba(0,212,255,0.2)]">
            <span className="text-aegis-cyan font-bold text-2xl font-mono">A</span>
          </div>
          <h2 className="text-xl font-bold tracking-widest text-white">AEGIS</h2>
          <h1 className="text-2xl font-bold text-white mt-2">Create Account</h1>
          <p className="text-xs text-aegis-text-secondary mt-1">Start building your autonomous digital immune system.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-aegis-text-secondary mb-1.5 font-medium">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full bg-[#111d33] border border-aegis-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-aegis-text-dim focus:outline-none focus:border-aegis-cyan transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-aegis-text-secondary mb-1.5 font-medium">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-[#111d33] border border-aegis-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-aegis-text-dim focus:outline-none focus:border-aegis-cyan transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs text-aegis-text-secondary mb-1.5 font-medium">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-[#111d33] border border-aegis-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-aegis-text-dim focus:outline-none focus:border-aegis-cyan transition-colors pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-aegis-text-dim hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1d64ec] hover:bg-[#2b72fb] text-white font-semibold py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(29,100,236,0.35)] text-sm font-sans flex items-center justify-center mt-2"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-aegis-border" />
          </div>
          <span className="relative bg-aegis-surface px-3 text-[11px] text-aegis-text-dim">or sign up with</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => handleSocialSignup("google")}
            className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#111d33] hover:bg-[#162544] border border-aegis-border rounded-xl text-xs text-white transition-colors"
          >
            <span className="font-bold text-xs">G</span> Google
          </button>
          <button
            onClick={() => handleSocialSignup("microsoft")}
            className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#111d33] hover:bg-[#162544] border border-aegis-border rounded-xl text-xs text-white transition-colors"
          >
            <span className="text-[10px]">■</span> Microsoft
          </button>
          <button
            onClick={() => handleSocialSignup("github")}
            className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#111d33] hover:bg-[#162544] border border-aegis-border rounded-xl text-xs text-white transition-colors"
          >
            <span className="text-xs">⌨</span> GitHub
          </button>
        </div>

        <p className="text-center text-xs text-aegis-text-dim mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-aegis-cyan font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
