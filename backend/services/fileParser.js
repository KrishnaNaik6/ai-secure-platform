const pdfParse = require("pdf-parse");

async function parseFile(file) {
  if (!file) throw new Error("No file uploaded");

  const mimetype = file.mimetype;
  const filename = file.originalname;

  if (
    mimetype === "text/plain" ||
    filename.endsWith(".log") ||
    filename.endsWith(".txt")
  ) {
    return file.buffer.toString();
  }

  if (mimetype === "application/pdf") {
    const data = await pdfParse(file.buffer);
    return data.text;
  }

  throw new Error(`Unsupported file type: ${mimetype}`);
}

module.exports = { parseFile };