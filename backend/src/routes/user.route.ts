import express from "express";
import verifyJWT from "../utils/verifyJWT.ts";
import {
    createProfileImage,
    getUser,
    updateProfile,
    updateProfileImage,
    updateSocialMedia,
} from "../controllers/authController.ts";
import {
    profileValidation,
    socialMediaValidation,
} from "../utils/validations/auth.validation.ts";
import { upload } from "../utils/multer.ts";

const userRouter = express.Router();

userRouter
    .route("/")
    .get(verifyJWT, getUser)
    .patch(verifyJWT, profileValidation, updateProfile);

userRouter.route("/upload").post(verifyJWT, createProfileImage);

userRouter.route("/upload/:oldFilename").put(verifyJWT, updateProfileImage);

userRouter
    .route("/socialMedia")
    .patch(verifyJWT, socialMediaValidation, updateSocialMedia);

export default userRouter;
