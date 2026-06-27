"use client";

import { useState, useRef, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

interface Message {
  id: string;
  role: "user" | "offendr";
  content: string;
}

const EXAMPLE_EXCUSES = [
  "I don't feel like going to the gym today",
  "I'll start my diet on Monday",
  "I'm too tired to study",
  "I'll call my mum back later",
  "I don't have time to read",
  "I'll start that project next week",
];

export default function ChatInterface({ userId }: { userId: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [shaking, setShaking] = useState(false);
  const [offenseCount, setOffenseCount] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  // Load chat history on mount
  useEffect(() => {
    async function loadHistory() {
      const { data } = await supabase
        .from("messages")
        .select("id, role, content")
        .eq("user_id", userId)
        .order("created_at", { ascending: true })
        .limit(100);

      if (data && data.length > 0) {
        const loaded: Message[] = data.map((row) => ({
          id: row.id,
          role: row.role === "assistant" ? "offendr" : "user",
          content: row.content,
        }));
        setMessages(loaded);
        setOffenseCount(loaded.filter((m) => m.role === "offendr").length);
      }
      setFetching(false);
    }
    loadHistory();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const triggerShake = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 400);
  };

  const saveMessage = async (role: "user" | "assistant", content: string) => {
    await supabase.from("messages").insert({ user_id: userId, role, content });
  };

  const sendMessage = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    await saveMessage("user", content);

    try {
      const res = await fetch("/api/offend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          history: messages.slice(-8).map((m) => ({
            role: m.role === "offendr" ? "assistant" : "user",
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "API error");
      }

      const offendrMsg: Message = {
        id: crypto.randomUUID(),
        role: "offendr",
        content: data.response,
      };

      setMessages((prev) => [...prev, offendrMsg]);
      setOffenseCount((c) => c + 1);
      triggerShake();
      await saveMessage("assistant", data.response);
    } catch (err) {
      const errMsg: Message = {
        id: crypto.randomUUID(),
        role: "offendr",
        content: err instanceof Error ? err.message : "EVEN THE SERVER IS SICK OF YOUR EXCUSES. Try again.",
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (fetching) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "40vh",
          fontFamily: "Impact, Arial Black, sans-serif",
          fontSize: "18px",
          color: "#dc2626",
          letterSpacing: "0.1em",
        }}
      >
        LOADING YOUR HISTORY OF FAILURE
        <span className="cursor-blink" />
      </div>
    );
  }

  return (
    <div
      className="flex flex-col w-full max-w-3xl mx-auto"
      style={{ minHeight: "60vh" }}
    >
      {/* Offense counter */}
      {offenseCount > 0 && (
        <div
          style={{
            background: "#111",
            color: "#6b7280",
            padding: "6px 16px",
            fontFamily: "Arial, sans-serif",
            fontSize: "11px",
            letterSpacing: "0.12em",
            borderBottom: "2px solid #1a1a1a",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          {offenseCount} offense{offenseCount !== 1 ? "s" : ""} delivered · still no excuses accepted
        </div>
      )}

      {/* Example excuses — only when no messages */}
      {messages.length === 0 && (
        <div style={{ padding: "32px 16px 0" }}>
          <p
            style={{
              fontFamily: "Arial Black, Arial, sans-serif",
              fontSize: "10px",
              letterSpacing: "0.15em",
              color: "#4b5563",
              marginBottom: "12px",
              textTransform: "uppercase",
            }}
          >
            Try one of these pathetic excuses:
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {EXAMPLE_EXCUSES.map((excuse) => (
              <button
                key={excuse}
                onClick={() => sendMessage(excuse)}
                style={{
                  background: "transparent",
                  border: "2px solid #1f2937",
                  color: "#6b7280",
                  padding: "6px 12px",
                  fontFamily: "Arial, sans-serif",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget).style.borderColor = "#dc2626";
                  (e.currentTarget).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget).style.borderColor = "#1f2937";
                  (e.currentTarget).style.color = "#6b7280";
                }}
              >
                {excuse}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div
        style={{
          flex: 1,
          padding: "24px 16px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                maxWidth: "85%",
                padding: "14px 18px",
                background: msg.role === "user" ? "#111" : "#000",
                border:
                  msg.role === "user"
                    ? "2px solid #1f2937"
                    : "3px solid #dc2626",
                color: msg.role === "user" ? "#d1d5db" : "#fff",
                fontFamily:
                  msg.role === "offendr"
                    ? "Impact, Arial Black, sans-serif"
                    : "Arial, sans-serif",
                fontSize: msg.role === "offendr" ? "18px" : "15px",
                lineHeight: msg.role === "offendr" ? "1.45" : "1.6",
                letterSpacing: msg.role === "offendr" ? "0.02em" : "normal",
                boxShadow:
                  msg.role === "offendr" ? "4px 4px 0 #7f1d1d" : "none",
              }}
            >
              {msg.role === "offendr" && (
                <span
                  style={{
                    display: "block",
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    color: "#dc2626",
                    marginBottom: "8px",
                    fontFamily: "Arial Black, sans-serif",
                    textTransform: "uppercase",
                  }}
                >
                  Offendr says:
                </span>
              )}
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex" }}>
            <div
              style={{
                border: "3px solid #dc2626",
                padding: "14px 18px",
                fontFamily: "Impact, Arial Black, sans-serif",
                fontSize: "16px",
                color: "#dc2626",
                letterSpacing: "0.1em",
              }}
            >
              LOADING YOUR REALITY CHECK
              <span className="cursor-blink" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div
        className={shaking ? "shake" : ""}
        style={{
          borderTop: "3px solid #dc2626",
          padding: "16px",
          background: "#000",
          position: "sticky",
          bottom: 0,
        }}
      >
        <div style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your excuse here... if you dare."
            rows={2}
            disabled={loading}
            style={{
              flex: 1,
              background: "#0a0a0a",
              border: "3px solid #1f2937",
              color: "#fff",
              padding: "12px 16px",
              fontFamily: "Arial, sans-serif",
              fontSize: "15px",
              resize: "none",
              outline: "none",
              lineHeight: "1.5",
            }}
            onFocus={(e) => { e.target.style.borderColor = "#dc2626"; }}
            onBlur={(e) => { e.target.style.borderColor = "#1f2937"; }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            style={{
              background: loading || !input.trim() ? "#111" : "#dc2626",
              border: "3px solid",
              borderColor: loading || !input.trim() ? "#1f2937" : "#dc2626",
              color: loading || !input.trim() ? "#4b5563" : "#fff",
              padding: "0 24px",
              height: "64px",
              fontFamily: "Impact, Arial Black, sans-serif",
              fontSize: "14px",
              letterSpacing: "0.1em",
              cursor: loading || !input.trim() ? "not-allowed" : "pointer",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              if (!loading && input.trim())
                (e.currentTarget).style.background = "#b91c1c";
            }}
            onMouseLeave={(e) => {
              if (!loading && input.trim())
                (e.currentTarget).style.background = "#dc2626";
            }}
          >
            HIT ME
          </button>
        </div>
        <p
          style={{
            marginTop: "8px",
            fontSize: "11px",
            color: "#374151",
            fontFamily: "Arial, sans-serif",
            letterSpacing: "0.05em",
          }}
        >
          Enter to submit · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
