import { NextResponse } from "next/server";

// ---------------- COST ----------------
function calculateCost(tokens: number, model: string) {
  const pricing = {
    Groq: 0.0002,
    FastAI: 0.00005,
    DeepThink: 0.0004,
  };

  if (model.includes("Groq")) return (tokens / 1000) * pricing.Groq;
  if (model.includes("Fast")) return (tokens / 1000) * pricing.FastAI;
  if (model.includes("Deep")) return (tokens / 1000) * pricing.DeepThink;

  return 0;
}

// ---------------- SIMULATED RESPONSES ----------------

function generateFastResponse(input: string) {
  return `${input} is a commonly known concept with practical everyday relevance.`;
}

function generateDeepResponse(input: string) {
  return `${input} can be understood in a structured way:

1. Definition: What it represents.
2. Context: Where it is used.
3. Importance: Why it matters.

Understanding depends on use case and depth of analysis.`;
}

function simulateModels(input: string) {
  const length = input.length;

  return [
    {
      model: "FastAI (Simulated)",
      text: generateFastResponse(input),
      tokens: Math.floor(length * 0.8),
      latency: Math.floor(Math.random() * 100) + 50,
      cost: calculateCost(Math.floor(length * 0.8), "FastAI"),
      ncu: 1.0,
    },
    {
      model: "DeepThink (Simulated)",
      text: generateDeepResponse(input),
      tokens: Math.floor(length * 1.8),
      latency: Math.floor(Math.random() * 200) + 150,
      cost: calculateCost(Math.floor(length * 1.8), "DeepThink"),
      ncu: 2.8,
    },
  ];
}

// ---------------- MAIN ----------------

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = body.message;

    let realModel;

    try {
      const start = Date.now();

      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          },
          body: JSON.stringify({
            model: "llama-3.1-8b-instant",
            messages: [
              { role: "system", content: "Be helpful and concise." },
              { role: "user", content: message },
            ],
          }),
        }
      );

      const latency = Date.now() - start;

      if (!response.ok) {
        const errorText = await response.text();

        realModel = {
          model: "Groq (Error)",
          text: errorText,
          tokens: 0,
          latency: 0,
          cost: 0,
          ncu: 0,
        };
      } else {
        const data = await response.json();

        const tokens = data?.usage?.total_tokens || 0;

        realModel = {
          model: "Groq (LLaMA3)",
          text: data?.choices?.[0]?.message?.content || "No response",
          tokens,
          latency,
          cost: calculateCost(tokens, "Groq"),
          ncu: tokens * 0.02,
        };
      }
    } catch (err) {
      realModel = {
        model: "Groq (Error)",
        text: "Fetch failed",
        tokens: 0,
        latency: 0,
        cost: 0,
        ncu: 0,
      };
    }

    const simulated = simulateModels(message);

    return NextResponse.json({
      results: [realModel, ...simulated],
    });

  } catch (err) {
    return NextResponse.json({
      results: [
        {
          model: "System Error",
          text: "Something went wrong.",
          tokens: 0,
          latency: 0,
          cost: 0,
          ncu: 0,
        },
      ],
    });
  }
}