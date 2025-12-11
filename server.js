const express = require("express")
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db.js");
const app = express()
dotenv.config()
app.use(express.json())
app.use(cors());
connectDB()
app.use("/api/notes", require("./routes/noteRoutes.js"));
app.use("/api/auth", require("./routes/authRoutes.js"))
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("Your server is running on the port 3000")
})