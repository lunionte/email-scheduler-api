import Mailjet from "node-mailjet";

export class EmailService {
    private mailjetClient;

    constructor() {
        this.mailjetClient = Mailjet.apiConnect(
            process.env.MJ_API_KEY || "",
            process.env.MJ_API_SECRET || ""
        );
    }
    async sendEmail(to: string, subject: string, text: string) {
        const request = this.mailjetClient
            .post("send", { version: "v3.1" })
            .request({
                Messages: [
                    {
                        From: {
                            Email: process.env.EMAIL_USER,
                        },
                        To: [
                            {
                                Email: to,
                            },
                        ],
                        Subject: subject,
                        TextPart: text,
                    },
                ],
            });
        const response = await request;

        if (!response || !response.body) {
            throw new Error("Erro ao enviar o email");
        }
        return response;
    }
}
