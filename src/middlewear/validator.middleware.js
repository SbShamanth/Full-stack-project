// import {validationResult} from 'express-validator';
// import { Apierror } from '../utils/api-error.js';

// export const validate=(req,res,next)=>{
//     const errors=validationResult(req);
//     if(errors.isEmpty())
//     {
//         return next();
//     }
//     const extractederrors=[];
//     errors.array().map((err)=>{
// extractederrors.push({
//     [err.path]:err.msg,
// })
//     })
// throw new Apierror(422,"error in request sent params",extractederrors) 
// };
import { validationResult } from "express-validator";

export const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        const extractedErrors = [];

        errors.array().forEach((err) => {
            extractedErrors.push({
                [err.path]: err.msg,
            });
        });

        return res.status(422).json({
            success: false,
            message: "Error in request sent params",
            errors: extractedErrors,
        });
    }

    next();
};