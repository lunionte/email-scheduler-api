import { Joi } from "celebrate";

export const newEmailSchema = Joi.object().keys({
    to: Joi.string().email().required(),
    subject: Joi.string().trim().max(255),
    text: Joi.string().trim().max(1000),
});
