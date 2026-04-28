import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const player = await req.json();

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You MUST return valid JSON.

STRICT FORMAT:
{
 "season": number,
 "club": string,
 "rating": number,
 "stats": {
   "matches": number,
   "goals": number,
   "assists": number
 },
 "event": string,
 "choices": [
   "Option 1",
   "Option 2",
   "Option 3"
 ]
}

RULES:
- choices MUST always exist
- always 3 items
- no missing fields
- no extra text
`
        },
        { role: "user", content: JSON.stringify(player) }
      ],
    }),
  });

  const data = await res.json();
  let text = data.choices?.[0]?.message?.content || "{}";

text = text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

let parsed;

try {
  parsed = JSON.parse(text);
} catch {
  parsed = {};
}

// 🔥 FORCE DEFAULT STRUCTURE
parsed.stats = parsed.stats || {
  matches: 0,
  goals: 0,
  assists: 0
};

parsed.choices = parsed.choices || [
  "Train harder",
  "Stay at club",
  "Seek transfer"
];

parsed.season = parsed.season || 1;
parsed.club = parsed.club || "Unknown Club";
parsed.rating = parsed.rating || 60;
parsed.event = parsed.event || "Started your career.";

return NextResponse.json(parsed);
}