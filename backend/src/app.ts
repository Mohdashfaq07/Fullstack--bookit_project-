import express from "express";
import cors from "cors";
import routes from "./routes";
import requestLogger from "./middleware/requestLogger";

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.use("/api", routes);

app.get("/", (_req, res) => res.json({ ok: true }));

export default app;

