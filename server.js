const express = require("express");
const multer = require("multer");
const axios = require("axios");
const fs = require("fs");

const app = express();
const upload = multer({ dest: "uploads/" });

const VERCEL_TOKEN = "vcp_5cis9m5FPDnZw1gIpWKrXK0GXgQ49SaDciGkjfEiajU0jLorfV43rRhJ";

app.use(express.static(__dirname));

app.post("/deploy", upload.single("htmlfile"), async (req, res) => {
    try {
        const projectName = req.body.name;
        const filePath = req.file.path;

        const fileContent = fs.readFileSync(filePath);

        const response = await axios.post(
            "https://api.vercel.com/v13/deployments",
            {
                name: projectName,
                files: [
                    {
                        file: "index.html",
                        data: fileContent.toString("base64"),
                        encoding: "base64"
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${VERCEL_TOKEN}`
                }
            }
        );

        res.send(`
            <h2>✅ Berhasil Deploy!</h2>
            <a href="https://${response.data.url}" target="_blank">
                https://${response.data.url}
            </a>
        `);

    } catch (err) {
        res.send("❌ Gagal: " + err.message);
    }
});

app.listen(3000, () => console.log("Server jalan di http://localhost:3000"));
