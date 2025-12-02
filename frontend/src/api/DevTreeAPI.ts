import { isAxiosError } from "axios";
import { axiosApi } from "../utils/axios_Interceptors_Config/axios.request.response";
import type { TProfile, User } from "../types";
import { toast } from "react-toastify";
import type { ISocialMedia } from "../pages/LinkTreeView/components/interfaces";

//OBTENER DATOS DEL USUARIO
export const getUser = async () => {
    try {
        const { data } = await axiosApi.get<User>("/user");
        return data!;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            console.log(error.response.data.error);
        }
    }
};

// ACTUALIZAR DATOS DEL PERFIL
export const updateProfile = async (data: TProfile) => {
    try {
        const response = await axiosApi.patch("/user", data);

        //notificacion con toastify
        toast.success(response.data.message, {
            position: "top-right",
            autoClose: 2000,
            theme: "light",
        });
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            console.log(error.response.data.error);

            //notificacion con toastify
            toast.error(error.response.data.error, {
                position: "top-right",
                autoClose: 2000,
                theme: "light",
            });
        }
        console.log("error");
        throw error;
    }
};

//CREAR IMAGEN SI NO EXISTE ALGUNA
export const createProfileImage = async (image: any) => {
    try {
        const formData = new FormData();
        formData.append("image", image);
        const response = await axiosApi.post("/user/upload", formData);

        //notificacion con toastify
        toast.success(response.data.message, {
            position: "top-right",
            autoClose: 2000,
            theme: "light",
        });
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            console.log(error.response.data.error);

            //notificacion con toastify
            toast.error(error.response.data.error, {
                position: "top-right",
                autoClose: 2000,
                theme: "light",
            });
        }
        console.log("error");
        throw error;
    }
};

//ACTUALIZAR IMAGEN
export type DataImage = {
    image: File;
    publicId: string;
};
export const updateProfileImage = async ({ image, publicId }: DataImage) => {
    try {
        const formData = new FormData();
        formData.append("image", image);
        if (publicId) {
            const response = await axiosApi.put(
                `/user/upload/${publicId}`,
                formData
            );

            //notificacion con toastify
            toast.success(response.data.message, {
                position: "top-right",
                autoClose: 2000,
                theme: "light",
            });
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            console.log(error.response.data.error);

            //notificacion con toastify
            toast.error(error.response.data.error, {
                position: "top-right",
                autoClose: 2000,
                theme: "light",
            });
        }
    }
};

export const updateSocialMedia = async (social_Media: ISocialMedia[]) => {
    try {
        const socialMedia = { social_Media };
        const response = await axiosApi.patch("/user/socialMedia", socialMedia);

        //notificacion con toastify
        toast.success(response.data.message, {
            position: "top-right",
            autoClose: 2000,
            theme: "light",
        });
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            console.log(error.response.data.error);

            //notificacion con toastify
            toast.error(error.response.data.error, {
                position: "top-right",
                autoClose: 2000,
                theme: "light",
            });
        }
    }
};
