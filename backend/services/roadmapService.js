const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function generateRoadmap(career) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.4,
    max_tokens: 900,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `You are a practical career mentor. Create a personalized, sequential learning roadmap for the profession the user names. Return valid JSON only, in this shape:
{"title":"Career Roadmap: <profession>","steps":[{"title":"Short stage name","description":"Concrete skills and actions for this stage."}]}
Include 5 to 7 useful stages from fundamentals through projects and job preparation. Keep each description concise and specific to the profession.`,
      },
      {
        role: "user",
        content: `Create a roadmap for becoming a ${career}.`,
      },
    ],
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Groq returned an empty roadmap");
  }

  let roadmap;
  try {
    roadmap = JSON.parse(content);
  } catch {
    throw new Error("Groq returned an invalid roadmap");
  }

  if (
    typeof roadmap.title !== "string" ||
    !Array.isArray(roadmap.steps) ||
    roadmap.steps.length < 5 ||
    roadmap.steps.length > 7 ||
    roadmap.steps.some(
      (step) =>
        !step ||
        typeof step.title !== "string" ||
        typeof step.description !== "string" ||
        !step.title.trim() ||
        !step.description.trim(),
    )
  ) {
    throw new Error("Groq returned an incomplete roadmap");
  }

  return {
    career,
    title: roadmap.title.trim(),
    steps: roadmap.steps.map((step) => ({
      title: step.title.trim(),
      description: step.description.trim(),
    })),
  };
}

module.exports = generateRoadmap;
