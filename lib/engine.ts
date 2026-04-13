import { scenarios } from "./scenarios";

export function detectScenario(input: string) {
  const text = input.toLowerCase();

  if (text.includes("coffee") || text.includes("cafe")) return "coffee";

  if (text.includes("analysis") || text.includes("data") || text.includes("trend"))
    return "analysis";

  if (text.includes("why") || text.includes("reason") || text.includes("explain"))
    return "reasoning";

  return null;
}

export function generateResponse(type: string) {
  const scenario = scenarios[type as keyof typeof scenarios];

  const response =
    scenario.responses[
      Math.floor(Math.random() * scenario.responses.length)
    ];

  return {
    text: response,
    tokens: scenario.tokens,
    modelA: scenario.modelA,
    modelB: scenario.modelB,
  };
}