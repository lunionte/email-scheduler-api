import nodemailer from "nodemailer";

export class EmailService {
    private transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD,
            },
        });
    }
    async sendEmail(to: string, subject: string, text: string) {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            text,
        };

        const info = await this.transporter.sendMail(mailOptions);
        if (!info) {
            throw new Error("Erro ao enviar email");
        }
        return info;
    }
}
