const GITHUB_MODELS_URL = "https://models.inference.ai.azure.com/chat/completions";

export async function askLlm(prompt) {
  if (process.env.USE_LLM !== "1") {
    return "Mock review: low code risk, merge after CI passes.";
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return "Mock review: set GITHUB_TOKEN to use GitHub Models.";
  }

  const model = process.env.MODEL || "gpt-4o-mini";
  const response = await fetch(GITHUB_MODELS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "system",
          content: "You are a concise security reviewer for dependency upgrade PRs."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.1
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    return `Mock review fallback: LLM call failed (${response.status}) ${errorText}`;
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || "No response from LLM.";
}

