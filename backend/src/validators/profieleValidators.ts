
import { body, param } from "express-validator";
import { handleInputErrors } from "../middleware/validationMiddlewae";


export const postProfileValidators = [

    body('name')
    .isString().withMessage('Name must be a string')
    .notEmpty().withMessage('Name is required'),

    body('title')
    .isString().withMessage('Title must be a string')
    .notEmpty().withMessage('Title is required'),



   

    body('cvUrl')   
    .isString().withMessage('CV URL must be a string')
    .notEmpty().withMessage('CV URL is required'),

    body('socialMedia')
    .isString().withMessage('Social Media must be a string')
    .notEmpty().withMessage('Social Media is required'),

    body('email')
    .isString().withMessage('Email must be a string')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Email must be a valid email address'),

    body('phone')
    .isString().withMessage('Phone must be a string')
    .isLength({min:10, max:10}).withMessage('phone must be 10 characters long')
    .notEmpty().withMessage('Phone is required')
    .matches(/^[0-9]{10}$/).withMessage('phone must contain only numbers'),


    handleInputErrors


]

export const putProfileValidators = [
    
    param('id')
    .isInt().withMessage('ID must be an integer'),

    handleInputErrors
    
]

export const postTechnologyValidators = [
    body('name')
    .isString().withMessage('Name must be a string')
    .notEmpty().withMessage('Name is required'),

    body('iconUrl')
    .isString().withMessage('Icon URL must be a string')
    .notEmpty().withMessage('Icon URL is required'),

    handleInputErrors


]

export const putTechnologyValidators = [
    param('id')
    .isInt().withMessage('ID must be an integer'),

    handleInputErrors
   
]