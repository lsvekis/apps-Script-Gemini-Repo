const GEMINI_API_KEY = "YOUR_API_KEY_HERE";
const GEMINI_MODEL   = "gemini-2.5-flash";

function callGemini(prompt, text) {
  const url = `https://generativelanguage.googleapis.com/v1/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const payload = {
    contents: [{
      parts: [{
        text: `${prompt}${text ? "\n\n---\n\n" + text : ""}`
      }]
    }]
  };

  const options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  try {
    const res = UrlFetchApp.fetch(url, options);
    const body = res.getContentText();
    const json = JSON.parse(body);

    if (json.candidates &&
        json.candidates[0]?.content?.parts?.[0].text) {
      return json.candidates[0].content.parts[0].text;
    }

    if (json.error) {
      return "Gemini API error: " + json.error.message;
    }

    return "Unexpected Gemini response:\n" + body;

  } catch (e) {
    return "Exception calling Gemini: " + e;
  }
}

function testGemini() {
  const result = callGemini(
    "Summarize this in one sentence:",
    "Google Apps Script lets you automate tasks across Google Workspace."
  );
  Logger.log(result);
}