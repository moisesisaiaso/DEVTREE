import type { ISocialMedia } from "../pages/LinkTreeView/components/SocialMediaInput";

export type ProfileImage = {
    _id?: string;
    url?: string;
    filename?: string;
    public_id?: string;
    owner?: string;
};

export type User = {
    name: string;
    email: string;
    handle: string;
    _id: string;
    description: string;
    social_Media: ISocialMedia[];
    profileImage?: ProfileImage;
};

export type RegisterForm = Pick<User, "name" | "email" | "handle"> & {
    password: string;
    passwordRepeat?: string;
};

export type LoginForm = Pick<User, "email"> & { password: string };

export type TProfile = Pick<User, "handle" | "description"> & {
    image?: any;
};
