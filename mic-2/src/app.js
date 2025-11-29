import express from "express";
import cors from "cors";
import morgan from "morgan";
import helloRoutes from "./routes/helloRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/hello", helloRoutes);

app.get("/health", (req, res) => res.json({ status: "UP" }));

app.use(errorHandler);

export default app;
