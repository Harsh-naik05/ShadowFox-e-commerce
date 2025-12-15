const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "public"))); 
// Make sure frontend files are inside /public

// API routes
app.get("/api/products", (req, res) => {
    res.json([
        { id: 1, name: "Product A", price: 1000 },
        { id: 2, name: "Product B", price: 1500 },
        { id: 3, name: "Product C", price: 2000 }
    ]);
});

app.get("/api/products/:id", (req, res) => {
    const id = req.params.id;
    res.json({ id, name: `Product ${id}`, price: 1000 + id * 100 });
});

// Redirect all unknown routes to index.html
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
