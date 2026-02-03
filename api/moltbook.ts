import { groq } from "../lib/groq";
import { SYSTEM_PROMPT } from "../lib/prompt";

export default async function handler(req: Request) {
  const { input } = await req.json();

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: input }
    ]
  });

  return Response.json({
    output: completion.choices[0].message.content,
    agent: "funkrithm"
  });
}
