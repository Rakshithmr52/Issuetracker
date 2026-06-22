const express = require('express');
const router = express.Router();

const Issue = require('../model/Issue');

router.get('/', async (req, res) => {
  try {

    const issues = await Issue.find();

    res.json(issues);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

router.post('/', async (req, res) => {
  try {

    const newIssue = new Issue(req.body);

    const savedIssue =
      await newIssue.save();

    res.status(201).json(savedIssue);

  } catch (error) {

    res.status(400).json({
      message: error.message
    });

  }
});

router.patch('/:id', async (req, res) => {
  try {

    const issue =
      await Issue.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
      );

    if (!issue) {
      return res.status(404).json({
        message: 'Issue not found'
      });
    }

    res.json(issue);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

router.delete('/:id', async (req, res) => {
  try {

    await Issue.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: 'Issue deleted'
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

module.exports = router;