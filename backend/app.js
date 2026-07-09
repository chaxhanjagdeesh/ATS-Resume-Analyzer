const express = require("express");
const cors = require("cors");
const app = express();
const fs = require("fs");
const axios = require("axios");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );
    }
});

const upload = multer({ storage });

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.post("/upload", upload.single("resume"), async (req, res) => {
    try {
        const python = await axios.post(
            "http://127.0.0.1:8000/analyze",
            {
                filePath: path.resolve(req.file.path)
            }
        );
        // console.log("Python Response:", python.data);
        fs.unlinkSync(req.file.path);
        res.json(python.data);
    } catch (err) {
        if (err.response) {
            console.log("Python Error:", err.response.data);
        } else {
            console.log(err);
        }
        res.status(500).json({
            success: false
        });
    }

});
app.listen(3000)
console.log("Server Started...")