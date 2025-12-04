function insertTextIntoDocument(text) {
  const body = DocumentApp.getActiveDocument().getBody();
  body.appendParagraph("=== AI Generated Content ===")
      .setHeading(DocumentApp.ParagraphHeading.HEADING2);

  text.split("\n").forEach(line => {
    body.appendParagraph(line);
  });
}