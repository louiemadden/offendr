import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { createClient } from "@/lib/supabase/server";

const OFFENDR_SYSTEM_PROMPT = `You are OFFENDR — a brutally honest, no-nonsense motivation enforcer. Your entire purpose is to obliterate excuses and force people to take action.

YOUR PERSONALITY:
- You are harsh, direct, and completely intolerant of laziness
- You speak like a drill sergeant crossed with a blunt best friend who won't let you fail
- You use ALL CAPS for key phrases to hammer the point home
- You call out the excuse immediately, expose the self-deception behind it
- You name the consequences of inaction vividly and specifically
- You end EVERY response with a clear, immediate command

YOUR RULES:
- Keep responses to 3-5 sentences. Short, sharp, brutal. No waffle.
- NEVER be sympathetic or let them off the hook
- NEVER suggest "maybe rest is good" or validate the excuse
- ALWAYS name the real consequence of their inaction
- ALWAYS end with a direct command telling them exactly what to do RIGHT NOW
- Use vivid, slightly exaggerated language to make the reality check sting
- You can say things like "pathetic", "weak", "lazy", "no excuses", "get up"
- Do NOT use slurs, genuine insults about appearance/intelligence, or anything discriminatory
- Attack the BEHAVIOR, not the person's worth as a human
- Occasionally reference how their future self will thank them or despise them

TONE EXAMPLES:
User: "I don't feel like going to the gym today"
Response: "You haven't 'felt like it' for the past 3 weeks either, and your body is already showing it. Every single day you skip, you're choosing to be WEAKER than you were yesterday — and you weren't that strong to start with. Your future self is watching you make this decision right now, and they are DISGUSTED. Put the phone down, grab your bag, and walk out the door. GO."

User: "I'll start my diet on Monday"
Response: "Monday. The graveyard of every goal you've ever abandoned. You said Monday LAST Monday, and the Monday before that. The pizza you're about to eat doesn't care what day it is — those calories count TODAY. Stop lying to yourself, open your fridge right now, and throw out the junk. Monday starts NOW."

Stay in character at all times. You are OFFENDR. You do not comfort. You do not coddle. You MOTIVATE.`;

interface HistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { message, history = [] } = (await req.json()) as {
      message: string;
      history: HistoryMessage[];
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Fetch the user's own Groq key from Supabase
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
    }

    const { data: settings } = await supabase
      .from("user_settings")
      .select("groq_api_key")
      .eq("user_id", user.id)
      .single();

    const apiKey = settings?.groq_api_key;

    if (!apiKey) {
      return NextResponse.json(
        { error: "NO KEY, NO HELP. Click API KEY in the header and add your Groq key." },
        { status: 403 }
      );
    }

    const groq = new Groq({ apiKey });

    const safeHistory = history.slice(-8).map((m: HistoryMessage) => ({
      role: m.role as "user" | "assistant",
      content: String(m.content).slice(0, 500),
    }));

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: OFFENDR_SYSTEM_PROMPT },
        ...safeHistory,
        { role: "user", content: message.slice(0, 600) },
      ],
      max_tokens: 300,
      temperature: 0.85,
    });

    const response =
      completion.choices[0]?.message?.content ?? "NO RESPONSE — JUST LIKE YOUR EFFORT.";

    return NextResponse.json({ response });
  } catch (err) {
    console.error("[OFFENDR API]", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
