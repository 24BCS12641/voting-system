const express = require('express');
const User = require('../models/User');
const Candidate = require('../models/Candidate');
const Block = require('../blockchain/block');
const Blockchain = require('../blockchain/blockchain');

const router = express.Router();
const blockchain = new Blockchain();

router.post('/', async (req, res) => {
  try {
    const { userId, candidateId } = req.body;

    const user = await User.findById(userId);
    if (user.hasVoted) {
      return res.status(400).send("❌ Already voted");
    }

    // Add vote to blockchain
    const block = new Block(
      blockchain.chain.length,
      Date.now(),
      { voter: userId, candidate: candidateId }
    );

    blockchain.addBlock(block);

    // Update user
    user.hasVoted = true;
    await user.save();

    // Update candidate votes
    await Candidate.findByIdAndUpdate(candidateId, {
      $inc: { votes: 1 }
    });

    res.send("✅ Vote recorded");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

module.exports = router;