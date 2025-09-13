const express = require("express");
const Poll = require("../models/Poll");

const router = express.Router();

// Create Poll
router.post("/", async (req, res) => {
  try {
    const { question, creatorId, options } = req.body;
    if (!question || !creatorId || !options?.length)
      return res.status(400).json({ error: "Invalid data" });

    const poll = await Poll.create({
      question,
      isPublished: true,
      creator: creatorId,
      options: options.map(o => ({ text: o.text }))
    });

    res.status(201).json(poll);
  } catch (err) {
    console.error("Poll creation error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get Poll with results
router.get("/:id", async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id).populate("creator", "name email");
    if (!poll) return res.status(404).json({ error: "Poll not found" });

    const results = poll.options.map(o => ({
      id: o._id,
      text: o.text,
      votes: o.votes.length
    }));

    res.json({ id: poll._id, question: poll.question, creator: poll.creator, options: results });
  } catch (err) {
    console.error("Poll fetch error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Vote
router.post("/:pollId/vote", async (req, res) => {
  try {
    const { userId, optionId } = req.body;
    const poll = await Poll.findById(req.params.pollId);
    if (!poll) return res.status(404).json({ error: "Poll not found" });

    const option = poll.options.id(optionId);
    if (!option) return res.status(400).json({ error: "Option not found" });

    if (option.votes.includes(userId)) {
      return res.status(409).json({ error: "User already voted for this option" });
    }

    option.votes.push(userId);
    await poll.save();

    // broadcast results
    const io = req.app.get("io");
    if (io) {
      io.to(`poll:${poll._id}`).emit("pollResults", {
        pollId: poll._id,
        options: poll.options.map(o => ({
          id: o._id,
          text: o.text,
          votes: o.votes.length
        }))
      });
    }

    res.status(201).json({ success: true });
  } catch (err) {
    console.error("Vote error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
