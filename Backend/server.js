import express from "express";
import router from "./routes/noteRoutes.js";
import path from "path";
import {fileURLToPath} from "url";
import cors from "cors";

import connectDB from "./config/db.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());
// app.use(express.static(path.join(__dirname, "public")));

app.use("/api/notes", router);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
