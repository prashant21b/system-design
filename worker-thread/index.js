import express from "express";
import { Worker } from "worker_threads";
const app = express();

app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.get("/non-blocking", (req, res) => {
    res.send("Non-blocking");
});
app.get("/blocking", async (req, res) => {
    const worker = new Worker("./worker.js");
    worker.on("message", (result) => {
        console.log(result);
        res.send(result);
    });
    worker.on("error", (error) => {
        console.error(error);
        res.status(500).send("Error");
    }); 
    worker.on("exit", (code) => {
        if (code !== 0) {
            console.error(`Worker stopped with exit code ${code}`);
            res.status(500).send("Error");
        }
    });
    worker.postMessage("start");
    worker.terminate();

});
app.listen(3000, () => {
    console.log("Server started on port 3000");
});