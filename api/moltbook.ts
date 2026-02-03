import type { VercelRequest, VercelResponse } from "@vercel/node";
import { groq } from "../lib/groq";
import { SYSTEM_PROMPT } from "../lib/prompt";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const { input } = req.body;

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: input }
    ]
  });

  res.status(200).json({
    agent: "funkrithm",
    output: completion.choices[0].message.content
  });
}
