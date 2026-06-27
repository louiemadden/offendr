"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SettingsModal({
  userId,
  onClose,
}: {
  userId: string;
  onClose: () => void;
}) {
  const [key, setKey] = useState("");
  const [saved, setSaved] = useState(false);
  const [hasKey, setHasKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("user_settings")
        .select("groq_api_key")
        .eq("user_id", userId)
        .single();
      if (data?.groq_api_key) setHasKey(true);
    }
    load();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const handleSave = async () => {
    if (!key.trim()) return;
    setLoading(true);
    setSaved(false);
    await supabase.from("user_settings").upsert({
      user_id: userId,
      groq_api_key: key.trim(),
      updated_at: new Date().toISOString(),
    });
    setHasKey(true);
    setKey("");
    setLoading(false);
    setSaved(true);
  };

  const handleRemove = async () => {
    setLoading(true);
    await supabase
      .from("user_settings")
      .update({ groq_api_key: null })
      .eq("user_id", userId);
    setHasKey(false);
    setLoading(false);
    setSaved(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.85)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#0a0a0a",
          border: "3px solid #dc2626",
          boxShadow: "6px 6px 0 #7f1d1d",
          width: "100%",
          maxWidth: "460px",
          padding: "28px 24px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "20px",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "Impact, Arial Black, sans-serif",
                fontSize: "22px",
                color: "#dc2626",
                letterSpacing: "0.08em",
                margin: 0,
                textTransform: "uppercase",
              }}
            >
              YOUR GROQ KEY
            </h2>
            <p
              style={{
                fontFamily: "Arial, sans-serif",
                fontSize: "12px",
                color: "#6b7280",
                margin: "4px 0 0",
              }}
            >
              Bring your own key from{" "}
              <span style={{ color: "#9ca3af" }}>console.groq.com</span>
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "2px solid #374151",
              color: "#6b7280",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontFamily: "Arial Black, sans-serif",
              fontSize: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Status */}
        <div
          style={{
            background: hasKey ? "#001a00" : "#1a1a1a",
            border: `2px solid ${hasKey ? "#16a34a" : "#374151"}`,
            padding: "10px 14px",
            marginBottom: "20px",
            fontFamily: "Arial Black, sans-serif",
            fontSize: "11px",
            letterSpacing: "0.1em",
            color: hasKey ? "#4ade80" : "#6b7280",
            textTransform: "uppercase",
          }}
        >
          {hasKey ? "✓ KEY ACTIVE" : "⚠ NO KEY SET — ADD YOURS BELOW TO USE OFFENDR"}
        </div>

        {/* Input */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
          <label
            htmlFor="groq-key"
            style={{
              fontFamily: "Arial Black, sans-serif",
              fontSize: "10px",
              letterSpacing: "0.2em",
              color: "#9ca3af",
              textTransform: "uppercase",
            }}
          >
            {hasKey ? "Replace Key" : "Enter Key"}
          </label>
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              id="groq-key"
              type={show ? "text" : "password"}
              value={key}
              onChange={(e) => { setKey(e.target.value); setSaved(false); }}
              placeholder="gsk_..."
              style={{
                flex: 1,
                background: "#000",
                border: "2px solid #374151",
                color: "#fff",
                padding: "11px 14px",
                fontFamily: "Arial, monospace",
                fontSize: "13px",
                outline: "none",
              }}
              onFocus={(e) => { e.target.style.borderColor = "#dc2626"; }}
              onBlur={(e) => { e.target.style.borderColor = "#374151"; }}
            />
            <button
              onClick={() => setShow((s) => !s)}
              style={{
                background: "transparent",
                border: "2px solid #374151",
                color: "#6b7280",
                padding: "0 12px",
                cursor: "pointer",
                fontFamily: "Arial, sans-serif",
                fontSize: "11px",
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
              }}
            >
              {show ? "HIDE" : "SHOW"}
            </button>
          </div>
        </div>

        {saved && (
          <div
            style={{
              background: "#001a00",
              border: "2px solid #16a34a",
              color: "#4ade80",
              padding: "8px 14px",
              fontFamily: "Arial Black, sans-serif",
              fontSize: "11px",
              letterSpacing: "0.1em",
              marginBottom: "16px",
            }}
          >
            KEY SAVED. NOW STOP WASTING TIME AND GET TO WORK.
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={handleSave}
            disabled={loading || !key.trim()}
            style={{
              flex: 1,
              background: loading || !key.trim() ? "#111" : "#dc2626",
              border: "3px solid",
              borderColor: loading || !key.trim() ? "#374151" : "#dc2626",
              color: loading || !key.trim() ? "#4b5563" : "#fff",
              padding: "12px",
              fontFamily: "Impact, Arial Black, sans-serif",
              fontSize: "15px",
              letterSpacing: "0.08em",
              cursor: loading || !key.trim() ? "not-allowed" : "pointer",
              textTransform: "uppercase",
            }}
          >
            {loading ? "SAVING..." : "SAVE KEY"}
          </button>

          {hasKey && (
            <button
              onClick={handleRemove}
              disabled={loading}
              style={{
                background: "transparent",
                border: "2px solid #374151",
                color: "#6b7280",
                padding: "12px 16px",
                fontFamily: "Arial Black, sans-serif",
                fontSize: "11px",
                letterSpacing: "0.08em",
                cursor: loading ? "not-allowed" : "pointer",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget).style.borderColor = "#dc2626";
                (e.currentTarget).style.color = "#dc2626";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget).style.borderColor = "#374151";
                (e.currentTarget).style.color = "#6b7280";
              }}
            >
              REMOVE
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
