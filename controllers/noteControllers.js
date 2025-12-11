const Note = require("../models/Note.js")

exports.getNotes = async (req, res) => {
    const notes = await Note.find({userId: req.user});
    res.json(notes)
} 
exports.createNote = async (req, res) => {
    const note = await Note.create({
        userId: req.user,
        title: req.body.title,
        content: req.body.content
    });
    res.json(note)
}
exports.updateNote = async (req, res) => {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(note)
}
exports.deleteNote = async (req, res) => {
    await Note.findByIdAndDelete(req.params.id)
    res.json({message: "Note Deleted"})
}