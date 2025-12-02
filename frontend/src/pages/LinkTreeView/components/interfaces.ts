import type { User } from "../../../types";

interface SocialMediaStyle {
    icon: string;
    stylesIcon: string;
    bg: string;
}

export interface SocialMediaStyles {
    Facebook: SocialMediaStyle;
    Github: SocialMediaStyle;
    Instagrame: SocialMediaStyle;
    X: SocialMediaStyle;
    Youtube: SocialMediaStyle;
    Linkedin: SocialMediaStyle;
    Whatsaap: SocialMediaStyle;
    Tiktok: SocialMediaStyle;
}

export type SocialMediaKey = keyof SocialMediaStyles;

export interface ISocialMedia {
    name: SocialMediaKey;
    url: string;
    enabled: boolean;
}

export interface SocialMediaProps {
    socialMedia: ISocialMedia;
    formData: User;
    setFormData: any;
}

//estilos para  iconos de redes sociales
export const socialMediaStyles: SocialMediaStyles = {
    Facebook: {
        icon: "fab fa-facebook",
        stylesIcon: "text-blue-800 text-3xl",
        bg: "bg-white",
    },
    Github: {
        icon: "fab fa-github",
        stylesIcon: "text-3xl text-black",
        bg: "bg-white",
    },
    Instagrame: {
        icon: "fab fa-instagram",
        stylesIcon: "text-lg text-white text-center",
        bg: "bg-[linear-gradient(0deg,_#f09433,_#e6683c,_#dc2743,_#cc2366,_#bc1888)]",
    },
    X: {
        icon: "fa-brands fa-x-twitter",
        stylesIcon: "text-lg text-white text-center ",
        bg: "bg-black",
    },
    Youtube: {
        icon: "fab fa-youtube",
        stylesIcon: "text-lg text-white text-center",
        bg: "bg-red-600",
    },
    Linkedin: {
        icon: "fa-brands fa-linkedin-in",
        stylesIcon: "text-lg text-white",
        bg: "bg-blue-900",
    },
    Whatsaap: {
        icon: "fab fa-whatsapp",
        stylesIcon: "text-lg",
        bg: "bg-green-700",
    },
    Tiktok: {
        icon: "fab fa-tiktok",
        stylesIcon: "text-lg",
        bg: "bg-black",
    },
};
