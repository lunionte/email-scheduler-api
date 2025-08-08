import express from "express";
import { emailRoutes } from "./routes/email.route";
import dotenv from "dotenv";
import { errors } from "celebrate";

dotenv.config();
const app = express();
app.use(express.json());

app.use("/api/send/email", emailRoutes);

app.use(errors());
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
