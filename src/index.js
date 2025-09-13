require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const usersRouter = require("./routes/users");
const pollsRouter = require("./routes/polls");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

app.use("/users", usersRouter);
app.use("/polls", pollsRouter);

app.set("io", io);

io.on("connection", socket => {
  console.log("Client connected:", socket.id);

  socket.on("joinPoll", ({ pollId }) => socket.join(`poll:${pollId}`));
  socket.on("leavePoll", ({ pollId }) => socket.leave(`poll:${pollId}`));

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// connect Mongo
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    server.listen(process.env.PORT, () => {
      console.log(`✅ Server running at http://localhost:${process.env.PORT}`);
    });
  })
  .catch(err => {
    console.error("❌ MongoDB connection error:", err);
  });
