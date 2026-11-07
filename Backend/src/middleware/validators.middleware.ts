import { body } from "express-validator";
import { RoleEnum } from "../database/models"

export const validateEmail = [
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Invalid email format."),
];

export const validatePassword = [
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters."),
];

export const validateRole = [
  body("role")
    .isString()
    .bail()
    .trim()
    .toUpperCase()
    .isIn(Object.values(RoleEnum))
    .withMessage("Invalid role")
]

export const validateName = [
  body("fullName")
    .isString()
    .bail()
    .trim()
    .toLowerCase()
    .customSanitizer(v => v.replace(/\s+/g, ' ')) // replace multi-sapces and tabs to ' ' between name and last name
    .isLength({ min: 1, max: 20}) 
    .withMessage("Name must be 1-20 characters!")
]

export const validatePhoneNumber = [
  body("phoneNumber")
  .isString()
  .bail()
  .trim()
  .customSanitizer(v => v.replace(/\s/g, '')) // delete all spaces to save number spaceless
  .isMobilePhone('any', { strictMode: true })
  .withMessage("Invalid phone number! Use international prefix, like +358 etc.")
]

export const validateBirthday = [
  body("birthday")
  .isString()
  .bail()
  .trim()
  .isDate({ format: 'YYYY-MM-DD', strictMode: true })
  .withMessage("Invalid date! Use exact format YYYY-MM-DD.")
]

export const validateVipCount = [
  body("vipCount")
  .isInt({ min: 0 })
  .withMessage("Invalid vipCount! Must be a non-negative integer.")
]

export const validateNormalCount = [
  body("normalCount")
  .isInt({ min: 0 })
  .withMessage("Invalid normalCount! Must be a non-negative integer.")
]

export const validatePaymentId = [
  body("paymentId")
  .isUUID()
  .withMessage("Invalid paymentId! Must be UUID type.")
]

export const validateEventId = [
  body("paymentId")
  .isUUID()
  .withMessage("Invalid paymentId! Must be UUID type.")
]