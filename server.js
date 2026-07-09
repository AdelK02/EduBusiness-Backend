require("dotenv").config();
const path = require("path");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

const authRoutes = require("./routes/authRoutes");
const http = require("http");
const server = http.createServer(app);

const io = require("socket.io")(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
io.on("connection", (socket) => {
  console.log("User connected");
  socket.on("approve-join", (data) => {
  io.emit(
    `approved-${data.studentId}`
  );
});

socket.on("reject-join", (data) => {
  io.emit(
    `rejected-${data.studentId}`
  );
});
  socket.on("student-request", (data) => {
  console.log("Student Request:", data);

  io.to(data.teacherId).emit(
    "student-request",
    data
  );
});
socket.on("teacher-join", (teacherId) => {
  console.log("Teacher joined room:", teacherId);
  socket.join(teacherId);
});
});
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/auth", authRoutes);
const studentRoutes = require("./routes/studentRoutes");

app.use("/api/students", studentRoutes);
//teacher
const teacherRoutes = require("./routes/teacherRoutes");
app.use("/api/teachers", teacherRoutes);
//course
const courseRoutes = require("./routes/courseRoutes");
const batchRoutes = require("./routes/batchRoutes");
app.use("/api/courses", courseRoutes);
app.use("/api/batches", batchRoutes);
//live class routes
const liveClassRoutes = require("./routes/liveClassRoutes");

app.use("/api/live-class", liveClassRoutes);


//app.use("/api/liveclasses",liveClassRoutes);
//recoded class routes
const recordedClassRoutes = require("./routes/recordedClassRoutes");

app.use("/api/recordedclasses", recordedClassRoutes);
///student progress tracking

//const progressRoutes = require("./routes/progressRoutes");
const reminderRoutes = require("./routes/reminders");
app.use("/api/reminders", reminderRoutes);

//app.use("/api/progress", progressRoutes);
//app.use("/api/live-class", require("./routes/liveClassRoutes"));
const attendanceRoutes = require("./routes/attendanceRoutes");

app.use("/api/attendance", attendanceRoutes);
// PAYMENT
const paymentRoutes = require("./routes/paymentRoutes");
app.use("/api/payment", paymentRoutes);
const certificateRoutes = require("./routes/certificateRoutes");
app.use("/api/certificate", certificateRoutes);
app.use("/certificates", express.static(path.join(__dirname, "certificates")));
//router.post("/generate", generateCertificate);

app.get("/", (req, res) => {
  res.send("Backend is working ✅");
});

server.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});