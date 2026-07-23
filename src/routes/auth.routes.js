import { Router } from "express";
import { registerUser, verifyemail, resendEmailVerification,
    Login ,logout,getcurrentuser,resendEmailVerification
 } from "../controllers/auth.controller.js";
import {validate} from '../middlewear/validator.middleware.js';
import {useregsitervalidator,userloginvalidator} from '../validators/index.js';
import { verifyjwt } from "../middlewear/auth.middelware.js";

const router=Router();

router.route('/register').post(
    useregsitervalidator(),
    validate,
    registerUser
);//when req is started it collects all errors in useregi and passto validate  fuctn to render nd then registeruser is calld

router.route('/login').post(
    userloginvalidator(),
    validate,
    Login
);

router.route('/logout').post(
 verifyjwt,
 logout
);

router.route("/current-user").
get(verifyjwt,getcurrentuser);

router.route("/verify-email/:verifictaiontoken").get(verifyemail);

router.route("/resend-verification-email").post(resendEmailVerification);

export default router;

 