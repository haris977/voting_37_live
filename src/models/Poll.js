const mongoose = require("mongoose");

const pollOptionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  votes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

const pollSchema = new mongoose.Schema({
  question: { type: String, required: true },
  isPublished: { type: Boolean, default: false },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  options: [pollOptionSchema]
}, { timestamps: true });

module.exports = mongoose.model("Poll", pollSchema);
