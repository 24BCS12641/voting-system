const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json()); // ✅ IMPORTANT
app.use(cors());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/votingDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Models
const User = require('./models/User');
const Candidate = require('./models/Candidate');

// ================= REGISTER =================
app.post('/register', async (req, res) => {
  try {
    console.log("Incoming data:", req.body);

    const { name, email, password } = req.body;

    // ❌ check empty
    if (!name || !email || !password) {
      return res.status(400).send("All fields required");
    }

    // ❌ check duplicate
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).send("User already exists");
    }

    // ✅ save user
    const newUser = new User({ name, email, password });
    await newUser.save();

    res.send("Registered Successfully");

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).send("Server Error");
  }
});
// ================= LOGIN =================
app.post('/auth/login', async (req, res) => {
  const user = await User.findOne(req.body);
  if (!user) return res.status(400).send("Invalid");

  res.json({ user });
});

// ================= ADD CANDIDATE =================
app.post('/add-candidate', async (req, res) => {
  try {
    const candidate = new Candidate(req.body);
    await candidate.save();
    res.send("Candidate added");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
});

// ================= GET CANDIDATES =================
app.get('/candidates', async (req, res) => {
  const data = await Candidate.find();
  res.json(data);
});

// ================= VOTE =================
app.post('/vote', async (req, res) => {
  try {
    const { userId, candidateId } = req.body;

    console.log("Vote:", userId, candidateId);

    const user = await User.findById(userId);
    if (!user) return res.send("User not found");

    if (user.hasVoted) {
      return res.send("Already voted");
    }

    const candidate = await Candidate.findById(candidateId);
    if (!candidate) return res.send("Candidate not found");

    // ✅ increase vote
    candidate.votes += 1;
    await candidate.save();

    // ✅ mark user
    user.hasVoted = true;
    await user.save();

    res.send("✅ Vote counted");

  } catch (err) {
    console.log(err);
    res.status(500).send("Vote error");
  }
});
// ✏️ Edit candidate
app.put('/candidate/:id', async (req, res) => {
  try {
    const { name, party, image } = req.body;

    await Candidate.findByIdAndUpdate(req.params.id, {
      name,
      party,
      image
    });

    res.send("Candidate updated");

  } catch (err) {
    console.log(err);
    res.status(500).send("Error updating");
  }
});
app.delete('/delete-election', async (req, res) => {
  try {
    await Candidate.deleteMany({});
    res.send("Election deleted");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error deleting election");
  }
});
app.put('/reset-votes', async (req, res) => {
  try {
    await Candidate.updateMany({}, { votes: 0 });
    await User.updateMany({}, { hasVoted: false });

    res.send("Votes reset successfully");

  } catch (err) {
    console.log(err);
    res.status(500).send("Error resetting votes");
  }
});
app.post('/add-candidate', async (req, res) => {
  try {
    const { name, party, image } = req.body;

    const newCandidate = new Candidate({
      name,
      party,
      image,
      votes: 0
    });

    await newCandidate.save();

    res.send("Candidate Added");

  } catch (err) {
    console.log(err);
    res.status(500).send("Error adding candidate");
  }
});

app.listen(5000, () => console.log("Server running on 5000"));