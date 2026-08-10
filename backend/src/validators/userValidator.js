import { body } from "express-validator";

export const updateProfileValidator = [
  body("name").optional().trim().isLength({ max: 50 }),
  body("username")
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .matches(/^[a-zA-Z0-9_.]+$/)
    .withMessage("Username can only contain letters, numbers, underscores and dots"),
  body("bio").optional().trim().isLength({ max: 150 }),
];
