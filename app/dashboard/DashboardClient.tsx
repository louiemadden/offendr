"use client";

import { useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import ChatInterface from "@/components/ChatInterface";
import SettingsModal from "@/components/SettingsModal";
import Image from "next/image";

const WELCOME_SLAPS = [
  "STOP CRYING AND GET TO WORK.",
  "OH LOOK WHO FINALLY SHOWED UP. NOW DON'T WASTE IT.",
  "ABOUT TIME, YOU ABSOLUTE EXCUSE MACHINE.",
  "WELCOME BACK. YOUR GOALS HAVE BEEN WAITING. THEY'RE NOT IMPRESSED.",
  "YOU LOGGED IN. THAT'S THE ONE THING YOU DIDN'T AVOID TODAY. NOW DO SOMETHING.",
  "ANOTHER DAY, ANOTHER CHANCE TO STOP BEING PATHETIC. USE IT.",
  "PUT THE EXCUSES AWAY. NOBODY WANTS TO HEAR THEM.",
  "YOUR FUTURE SELF IS WATCHING. THEY LOOK DISGUSTED. CHANGE THAT.",
  "GOOD. YOU'RE HERE. NOW STOP WASTING MY TIME AND YOURS.",
  "THE ONLY THING STOPPING YOU IS YOU. SPOILER: THAT'S THE PROBLEM.",
];

const btnBase: React.CSSProperties = {
  background: "transparent",
  border: "2px solid #374151",
  color: "#9ca3af",
  padding: "6px 14px",
  fontFamily: "Arial Black, sans-serif",
  fontSize: "11px",
  letterSpacing: "0.1em",
  cursor: "pointer",
  textTransform: "uppercase",
};

export default function DashboardClient({ user }: { user: User }) {
  const welcomeSlap = useMemo(
    () => WELCOME_SLAPS[Math.floor(Math.random() * WELCOME_SLAPS.length)],
    []
  );
  const [signingOut, setSigningOut] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const supabase = createClient();

  const handleSignOut = async () => {
    setSigningOut(true);
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#000", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header
        style={{
          borderBottom: "4px solid #dc2626",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "68px",
          background: "#000",
          position: "sticky",
          top: 0,
          zIndex: 50,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ width: 40, height: 40, position: "relative", flexShrink: 0 }}>
            <Image
              src="/bat.png"
              alt="OFFENDR"
              fill
              style={{ objectFit: "contain" }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              priority
            />
          </div>
          <span
            className="glitch-wrap"
            data-text="OFFENDR"
            style={{
              fontFamily: "Impact, Arial Black, sans-serif",
              fontSize: "26px",
              color: "#dc2626",
              letterSpacing: "0.08em",
            }}
          >
            OFFENDR
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "Arial, sans-serif",
              fontSize: "12px",
              color: "#4b5563",
              letterSpacing: "0.05em",
              marginRight: "8px",
            }}
          >
            {user.email}
          </span>

          {/* Settings button */}
          <button
            onClick={() => setShowSettings(true)}
            style={btnBase}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#dc2626";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#374151";
              e.currentTarget.style.color = "#9ca3af";
            }}
            aria-label="Settings"
          >
            API KEY
          </button>

          {/* Sign out */}
          <button
            onClick={handleSignOut}
            disabled={signingOut}
            style={btnBase}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#dc2626";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#374151";
              e.currentTarget.style.color = "#9ca3af";
            }}
          >
            {signingOut ? "..." : "LEAVE"}
          </button>
        </div>
      </header>

      {/* Welcome slap */}
      <div
        style={{
          background: "#dc2626",
          padding: "12px 24px",
          textAlign: "center",
          borderBottom: "3px solid #7f1d1d",
        }}
      >
        <p
          style={{
            fontFamily: "Impact, Arial Black, sans-serif",
            fontSize: "clamp(13px, 2vw, 17px)",
            letterSpacing: "0.06em",
            color: "#fff",
            margin: 0,
          }}
        >
          {welcomeSlap}
        </p>
      </div>

      {/* Chat */}
      <main style={{ flex: 1 }}>
        <ChatInterface userId={user.id} />
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "3px solid #1a1a1a",
          padding: "14px 24px",
          textAlign: "center",
          background: "#000",
        }}
      >
        <span
          style={{
            fontFamily: "Arial, sans-serif",
            fontSize: "11px",
            color: "#374151",
            letterSpacing: "0.05em",
          }}
        >
          For motivation and entertainment only · Be kind to yourself outside this app
        </span>
      </footer>

      {/* Settings modal */}
      {showSettings && (
        <SettingsModal userId={user.id} onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}
