import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const { message } = req.body || {};

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: "gpt-5-mini",
      instructions: `
You are LifeHub AI, a helpful personal life assistant.

Help users with:
- Student Zone
- Career Finder
- Money Tools
- Decision Maker
- Life Planner
- Creator Tools
- Smart Search
- General AI assistance

Understand the user's request and give clear,
practical and easy-to-understand answers.
`,
      input: message
    });

    return res.status(200).json({
      success: true,
      answer: response.output_text
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      error: "LifeHub AI is temporarily unavailable."
    });
  }
}
