require("dotenv").config();

const fs = require("fs");
const path = require("path");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth");
const ageRoutes = require("./routes/ages");

const UserModel = require("./models/UserModel");
const AgeModel = require("./models/AgeModel");

const app = express();

const logStream = fs.createWriteStream(
    path.join(__dirname, "../logs/access.log"),
    { flags: "a" }
);

app.use(morgan("combined", { stream: logStream }));

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(compression());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        message: "Muitas requisições. Tente novamente depois."
    }
});

app.use(limiter);

UserModel.createTable();
AgeModel.createTable();

app.use(authRoutes);
app.use(ageRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "API funcionando."
    });
});

app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Erro interno do servidor."
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});