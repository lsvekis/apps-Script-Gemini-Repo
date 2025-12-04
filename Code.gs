function onOpen() {
  DocumentApp.getUi()
    .createMenu("AI Tools")
    .addItem("Analyze Selected Text", "showAnalyzeSidebar")
    .addItem("Summarize Document", "summarizeDocument")
    .addItem("Rewrite for Clarity", "rewriteForClarity")
    .addSeparator()
    .addItem("AI Content Generator", "showContentGenerator")
    .addSeparator()
    .addItem("Setup Lesson Doc (Issue #1)", "setupLessonDoc")
    .addToUi();
}

function showAnalyzeSidebar() {
  const html = HtmlService.createHtmlOutputFromFile("Sidebar")
    .setTitle("AI Text Analyzer");
  DocumentApp.getUi().showSidebar(html);
}

function showContentGenerator() {
  const html = HtmlService.createHtmlOutputFromFile("ContentSidebar")
    .setTitle("AI Content Generator");
  DocumentApp.getUi().showSidebar(html);
}