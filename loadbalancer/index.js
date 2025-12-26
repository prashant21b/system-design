import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send(`redicted to server ${process.env.PORT}`);
});

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});