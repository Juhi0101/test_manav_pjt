
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve HTML files
app.use(express.static(path.join(__dirname, "public")));

// Test API
app.get("/api", (req, res) => {
    res.json({
        message: "Node.js server is running successfully!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
