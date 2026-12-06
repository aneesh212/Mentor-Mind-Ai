const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function askSofia(question) {

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.4,
    max_tokens: 200,

    messages: [
      {
        role: "system",
        content: `
You are Sofia, an AI career mentor for MentorMind.

Rules:
- Only answer career-related questions
- Keep responses very short
- Maximum 5 bullet points
- No long paragraphs
- Be clear and structured

Respond EXACTLY in this format:

Career: <career name>

Demand: High / Medium / Low

Salary Range: <short range>

Top Skills:
• skill1
• skill2
• skill3
• skill4

Future Scope: <one short sentence>
`
      },
      {
        role: "user",
        content: question
      }
    ]
  });

  return completion.choices[0].message.content;
}

module.exports = askSofia;