import { body } from "express-validator";

export const useregsitervalidator=()=>{
return [
    body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage('email is invalid'),

    body("username")
    .trim()
    .notEmpty()
    .withMessage('username is required')
    .withMessage('username must be in lower case')
    .isLength({min:3})
    .withMessage('username must be atleast 3 characters in length'),

    body("password")
    .trim()
    .notEmpty()
    .withMessage('password is required'),

    body('fullname')
    .trim()
    .optional()
]
}
export const userloginvalidator=()=>{
return [
  body("email")
    .optional()
    .notEmpty()
    .isEmail()
    .withMessage('email is invalid'),

  body('password')
  .notEmpty()
  .withMessage('password is required')

]
}

