import { Request, Response } from "express";
import { EmailService } from "../services/email.service";

export class EmailController {
    static async sendEmail(req: Request, res: Response) {
        const { to, subject, text } = req.body;
        const info = await new EmailService().sendEmail(to, subject, text);
        res.status(201).json({
            message: "Email enviado com sucesso!",
            messageId: info.body,
        });
    }
}
