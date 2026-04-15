import express from "express";
import cors from "cors";
import routes from "./routes/index.js";

const app = express();

// ✅ DEV CORS (allow all local origins)
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());
app.use("/api", routes);

app.get("/", (req, res) => {
  res.send("Matrix Law backend is running 🚀");
});

export default app;