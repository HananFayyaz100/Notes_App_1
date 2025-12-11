const mongoose = require("mongoose");
const noteSchema = new mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
    title: {type: String, require: true},
    content: {type: String, require: true},
    tag: {type: String, default: "General"}
}, {timestamps: true})

module.exports = mongoose.model("Note", noteSchema)