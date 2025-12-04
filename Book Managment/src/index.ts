import express, { Express } from "express";
import dotenv from "dotenv";
import bookRoutes from "./routes/bookRoutes";
import { errorHandler } from "./middlewares/errorHandler";
import { Logger } from "./middlewares/Logger";

dotenv.config();
const app: Express = express();

app.use(express.json());
app.use(Logger);

app.use("/api", bookRoutes);

app.use(errorHandler);

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`Server running on port ${port}`));
