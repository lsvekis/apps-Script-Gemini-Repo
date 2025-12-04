function generateContent(topic, style, length) {
  if (!topic) return { message: "Please enter a topic.", inserted: false };

  const prompt = `
Write content based on the topic.

Topic: ${topic}
Style: ${style || "neutral"}
Length: ${length || "medium"}

Use headings and structured writing.
`;

  const response = callGemini(prompt, "");
  insertTextIntoDocument(response);

  return { message: "Content generated.", inserted: true };
}