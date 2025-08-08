import { Router } from "express";
import { EmailController } from "../controllers/email.controller";
import expressAsyncHandler from "express-async-handler";
import { celebrate, Segments } from "celebrate";
import { newEmailSchema } from "../schemas/email.schema";

export const emailRoutes = Router();

emailRoutes.post(
    "/",
    celebrate({ [Segments.BODY]: newEmailSchema }),
    expressAsyncHandler(EmailController.sendEmail)
);
