const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function recommendCareer(data) {

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.4,
    max_tokens: 200,

    messages: [
      {
        role: "system",
        content: `
You are Sofia, an AI career advisor.

Based on user interests, skills, and preferences,
suggest the best career options.

Return ONLY JSON in this format:

{
 "recommended_careers": ["career1","career2","career3"],
 "reason": "short explanation"
}
`
      },
      {
        role: "user",
        content: `
Interests: ${data.interests}
Skills: ${data.skills}
Preferred Field: ${data.preferred_field}
Work Style: ${data.work_style}
`
      }
    ]
  });

  return completion.choices[0].message.content;
}

module.exports = recommendCareer;