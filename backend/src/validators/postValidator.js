import { body } from "express-validator";

export const createPostValidator = [
  body("caption").optional().trim().isLength({ max: 2200 }),
];

export const commentValidator = [
  body("text").trim().notEmpty().withMessage("Comment text is required").isLength({ max: 500 }),
];
