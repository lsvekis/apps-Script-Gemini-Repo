function analyzeSelectedText() {
  const doc = DocumentApp.getActiveDocument();
  const selection = doc.getSelection();

  if (!selection) return "No text selected.";

  let text = "";
  selection.getRangeElements().forEach(el => {
    const element = el.getElement();
    if (element.editAsText) {
      text += element.asText().getText() + "\n";
    }
  });

  const prompt = `
Analyze this text and provide:
- Insights
- Summary
- Improvements
- Sentiment
- Rewrite
`;

  return callGemini(prompt, text);
}

function summarizeDocument() {
  const bodyText = DocumentApp.getActiveDocument().getBody().getText();
  return callGemini("Summarize this document:", bodyText);
}

function rewriteForClarity() {
  const bodyText = DocumentApp.getActiveDocument().getBody().getText();
  return callGemini("Rewrite the document for clarity:", bodyText);
}