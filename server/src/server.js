import config from "#config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import sequelize from "#db/connection";
import v0Routes from "#routes/v0/indexRoutes";
import errorHandler from "#middlewares/errorHandler";

const app = express();
const PORT = config.port;

// config
app.use(cors(config.cors.allowedOrigins));
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

// api
app.use("/api/v0", v0Routes);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Servidor inicializado en: localhost:${PORT}`));

export default app;