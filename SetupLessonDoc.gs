function setupLessonDoc() {
  const body = DocumentApp.getActiveDocument().getBody();
  body.clear();
  body.appendParagraph("Apps Script + Gemini Mastery — Issue #1")
      .setHeading(DocumentApp.ParagraphHeading.HEADING1);
  body.appendParagraph("Sample content...").setHeading(DocumentApp.ParagraphHeading.HEADING2);
}