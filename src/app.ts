const express = require("express");
import type { Request, Response} from "express";
const app = express();
const port = 3000;
//cors


app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.get("/", (req: Request, res: Response) => {
    res.send("Hello");
    console.log("Response sent");
});

app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});