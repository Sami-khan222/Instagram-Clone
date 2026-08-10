import { body } from "express-validator";

export const sendMessageValidator = [
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Message text is required")
    .isLength({ max: 1000 })
    .withMessage("Message cannot exceed 1000 characters"),
];
