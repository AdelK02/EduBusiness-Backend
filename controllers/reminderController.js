const Student = require("../models/Student");

/* ================= SEND REMINDER ================= */
exports.sendReminder = async (req, res) => {
  try {
    const { course, batch, topic, date, time, link, message } = req.body;

    if (!course || !batch || !topic || !date || !time || !link)
      return res.status(400).json({ message: "All fields required" });

    // Fetch all students in this course & batch
    const students = await Student.find({ course, batch });

    // Prepare reminders (for SMS/WhatsApp)
    const reminders = students.map((s) => ({
      to: s.phone,
      message: `Reminder: ${topic} class\nCourse: ${course}\nBatch: ${batch}\nDate: ${new Date(
        date
      ).toDateString()} | Time: ${time}\nLink: ${link}\n${message || ""}`,
    }));

    // Here, you can integrate with Twilio or WhatsApp API
    // For now, just log
    console.log("Reminders to send:", reminders);

    res.json({ message: "Reminders prepared successfully", count: reminders.length });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};