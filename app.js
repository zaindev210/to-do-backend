import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import todoRoutes from "./src/route/todo.routes.js";
import dbConnection from "./src/config/dbConfig.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.set("view engine", "ejs");
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use((req, res, next) => {
  res.header("Cache-Control", "no-cache, no-store, must-revalidate");
  res.header("Pragma", "no-cache");
  res.header("Expires", "0");
  next();
});
app.set("views", path.join(__dirname, "src", "views"));
const PORT = process.env.PORT;
await dbConnection();

app.use("/v1", todoRoutes);

app.listen(PORT, () => {
  console.log(`App listening on PORT:${PORT}`);
});
