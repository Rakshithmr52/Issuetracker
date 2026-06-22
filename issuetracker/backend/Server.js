const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/issueDB')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const IssueRoutes = require('./routes/IssueRoutes');

app.use('/api/issues', IssueRoutes);

app.listen(5000, () =>
  console.log("Server running on port 5000")
);