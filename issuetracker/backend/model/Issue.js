const mongoose = require('mongoose');

const IssueSchema = new mongoose.Schema({
    id: String,
    title: String,
    status: String,
    owner: String,
    effort: String,
    createdDate: Date,
    dueDate: Date
});

module.exports = mongoose.model('Issue', IssueSchema);