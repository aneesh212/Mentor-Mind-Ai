const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function getMarketTrends(career) {

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.4,
    max_tokens: 200,

    messages: [
      {
        role: "system",
        content: `
You are Sofia, an AI career analyst.

Provide career market insights.

Return ONLY JSON in this format:

{
 "career": "",
 "demand": "Low | Medium | High",
 "average_salary": "",
 "growth_rate": "",
 "top_industries": ["","",""],
 "future_outlook": ""
}

Do not explain anything outside JSON.
`
      },
      {
        role: "user",
        content: `Analyze the job market for ${career}`
      }
    ]
  });

  return completion.choices[0].message.content;
}

module.exports = getMarketTrends;