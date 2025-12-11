const express = require("express")
const auth = require("../middleware/authMiddleware.js")
const {getNotes, createNote, updateNote, deleteNote} = require("../controllers/noteControllers.js");
const router = express.Router()
router.get("/", auth, getNotes);
router.post("/", auth, createNote);
router.put("/:id", auth, updateNote)
router.delete("/:id", auth, deleteNote)
module.exports = router;