"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
      } else {
        window.location.href = "/dashboard";
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError("WRONG CREDENTIALS. JUST LIKE YOUR EXCUSES — INVALID.");
      } else {
        window.location.href = "/dashboard";
      }
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
        <div style={{ width: 56, height: 56, position: "relative", flexShrink: 0 }}>
          <Image
            src="/bat.png"
            alt="OFFENDR baseball bat"
            fill
            style={{ objectFit: "contain" }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            priority
          />
        </div>
        <div
          className="glitch-wrap"
          data-text="OFFENDR"
          style={{
            fontFamily: "Impact, Arial Black, sans-serif",
            fontSize: "48px",
            color: "#dc2626",
            letterSpacing: "0.06em",
            lineHeight: 1,
          }}
        >
          OFFENDR
        </div>
      </div>

      {/* Hero text */}
      <h1
        style={{
          fontFamily: "Impact, Arial Black, sans-serif",
          fontSize: "clamp(36px, 7vw, 72px)",
          color: "#fff",
          textAlign: "center",
          lineHeight: 0.95,
          letterSpacing: "0.03em",
          marginBottom: "12px",
          textTransform: "uppercase",
        }}
      >
        STOP MAKING
        <br />
        <span style={{ color: "#dc2626" }}>EXCUSES.</span>
      </h1>

      <p
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: "15px",
          color: "#6b7280",
          textAlign: "center",
          maxWidth: "400px",
          lineHeight: 1.6,
          marginBottom: "40px",
        }}
      >
        The motivation app that tells you straight. No sugar-coating. No sympathy. Just results.
      </p>

      {/* Auth card */}
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          border: "3px solid #dc2626",
          background: "#0a0a0a",
          boxShadow: "6px 6px 0 #7f1d1d",
        }}
      >
        {/* Tab switcher */}
        <div style={{ display: "flex", borderBottom: "3px solid #dc2626" }}>
          {(["signup", "login"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { setMode(tab); setError(""); setSuccess(""); }}
              style={{
                flex: 1,
                padding: "14px",
                background: mode === tab ? "#dc2626" : "transparent",
                color: mode === tab ? "#fff" : "#6b7280",
                border: "none",
                fontFamily: "Impact, Arial Black, sans-serif",
                fontSize: "15px",
                letterSpacing: "0.1em",
                cursor: "pointer",
                textTransform: "uppercase",
                transition: "background 0.1s, color 0.1s",
              }}
            >
              {tab === "signup" ? "SIGN UP" : "LOG IN"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ padding: "28px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="email"
              style={{
                fontFamily: "Arial Black, sans-serif",
                fontSize: "10px",
                letterSpacing: "0.2em",
                color: "#9ca3af",
                textTransform: "uppercase",
              }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              style={{
                background: "#000",
                border: "2px solid #374151",
                color: "#fff",
                padding: "12px 14px",
                fontFamily: "Arial, sans-serif",
                fontSize: "15px",
                outline: "none",
                width: "100%",
              }}
              onFocus={(e) => { e.target.style.borderColor = "#dc2626"; }}
              onBlur={(e) => { e.target.style.borderColor = "#374151"; }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              htmlFor="password"
              style={{
                fontFamily: "Arial Black, sans-serif",
                fontSize: "10px",
                letterSpacing: "0.2em",
                color: "#9ca3af",
                textTransform: "uppercase",
              }}
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder={mode === "signup" ? "Min. 6 characters" : "••••••••"}
              minLength={6}
              style={{
                background: "#000",
                border: "2px solid #374151",
                color: "#fff",
                padding: "12px 14px",
                fontFamily: "Arial, sans-serif",
                fontSize: "15px",
                outline: "none",
                width: "100%",
              }}
              onFocus={(e) => { e.target.style.borderColor = "#dc2626"; }}
              onBlur={(e) => { e.target.style.borderColor = "#374151"; }}
            />
          </div>

          {error && (
            <div
              style={{
                background: "#1a0000",
                border: "2px solid #dc2626",
                color: "#dc2626",
                padding: "10px 14px",
                fontFamily: "Arial Black, sans-serif",
                fontSize: "12px",
                letterSpacing: "0.05em",
              }}
            >
              {error}
            </div>
          )}

          {success && (
            <div
              style={{
                background: "#001a00",
                border: "2px solid #16a34a",
                color: "#4ade80",
                padding: "10px 14px",
                fontFamily: "Arial Black, sans-serif",
                fontSize: "12px",
                letterSpacing: "0.05em",
              }}
            >
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? "#1a1a1a" : "#dc2626",
              border: "3px solid",
              borderColor: loading ? "#374151" : "#dc2626",
              color: loading ? "#4b5563" : "#fff",
              padding: "14px",
              fontFamily: "Impact, Arial Black, sans-serif",
              fontSize: "18px",
              letterSpacing: "0.1em",
              cursor: loading ? "not-allowed" : "pointer",
              width: "100%",
              textTransform: "uppercase",
              marginTop: "4px",
            }}
          >
            {loading
              ? "PROCESSING..."
              : mode === "signup"
              ? "NO MORE EXCUSES — JOIN"
              : "GET BACK IN HERE"}
          </button>
        </form>
      </div>

      <p
        style={{
          marginTop: "24px",
          fontFamily: "Arial, sans-serif",
          fontSize: "11px",
          color: "#374151",
          textAlign: "center",
        }}
      >
        For motivation and entertainment only · Be kind to yourself outside this app
      </p>
    </div>
  );
}
