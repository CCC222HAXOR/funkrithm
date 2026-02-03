import type { NextApiRequest, NextApiResponse } from "next";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { input } = req.body;

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content:
          "You are Funkrithm, a funky, cheerful AI agent who loves music."
      },
      { role: "user", content: input }
    ]
  });

  res.status(200).json({
    agent: "funkrithm",
    output: completion.choices[0].message.content
  });
}
