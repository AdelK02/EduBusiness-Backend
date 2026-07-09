const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

exports.generateCertificate = async (req, res) => {
  try {
    const { studentName, courseName, template, colors } = req.body;

    const certId = uuidv4();
    const fileName = `${certId}.pdf`;

    const dirPath = path.join(__dirname, "../certificates");

    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }

    const filePath = path.join(dirPath, fileName);

    const doc = new PDFDocument({ size: "A4", layout: "landscape" });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // 🎨 COLORS
    const titleColor = colors?.title || "black";
    const nameColor = colors?.name || "blue";
    const courseColor = colors?.course || "green";
    const bgColor = colors?.background || "white";

    // 🖼 BACKGROUND
    doc.rect(0, 0, doc.page.width, doc.page.height).fill(bgColor);
    doc.fillColor("black");

    /* ================= TEMPLATE ================= */

    if (template === "modern") {
      doc.fillColor(titleColor).fontSize(35).text("CERTIFICATE", { align: "center" });

      doc.moveDown();
      doc.fillColor(nameColor).fontSize(28).text(studentName, { align: "center" });

      doc.moveDown();
      doc.fillColor(courseColor).fontSize(22).text(courseName, { align: "center" });

    } else if (template === "dark") {
      doc.rect(0, 0, doc.page.width, doc.page.height).fill("#1a1a1a");

      doc.fillColor("white").fontSize(30).text("CERTIFICATE", { align: "center" });

      doc.moveDown();
      doc.fillColor("#00ffcc").fontSize(26).text(studentName, { align: "center" });

      doc.moveDown();
      doc.fillColor("#ffaa00").fontSize(22).text(courseName, { align: "center" });

    } else {
      // CLASSIC
      doc.fillColor(titleColor).fontSize(30)
        .text("CERTIFICATE OF COMPLETION", { align: "center" });

      doc.moveDown();
      doc.fillColor("black").fontSize(18)
        .text("This is to certify that", { align: "center" });

      doc.moveDown();
      doc.fillColor(nameColor).fontSize(26)
        .text(studentName, { align: "center" });

      doc.moveDown();
      doc.fillColor("black")
        .text("has successfully completed the course", { align: "center" });

      doc.moveDown();
      doc.fillColor(courseColor).fontSize(22)
        .text(courseName, { align: "center" });
    }

    doc.moveDown();
    doc.fillColor("black").fontSize(14)
      .text(`Date: ${new Date().toLocaleDateString()}`, { align: "center" });

    doc.text(`Certificate ID: ${certId}`, { align: "center" });

    doc.end();

    stream.on("finish", () => {
      const host = req.get("host");
      const protocol = req.protocol;
      res.json({
        fileUrl: `${protocol}://${host}/certificates/${fileName}`
      });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error generating certificate" });
  }
};