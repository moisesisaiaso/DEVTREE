import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { TProfile, User } from "../../types";

import {
    createProfileImage,
    getUser,
    updateProfile,
    updateProfileImage,
    type DataImage,
} from "../../api/DevTreeAPI";
import { useEffect } from "react";

export const ProfileView = () => {
    const { data: userData, isLoading } = useQuery({
        queryKey: ["user"],
        queryFn: () => getUser(),
    });

    const queryClient = useQueryClient();

    let url: string | undefined;
    let publicId: string | undefined;

    if (userData?.profileImage) {
        url = userData?.profileImage.url;
        publicId = userData?.profileImage.public_id;
    }

    const initialValues = {
        handle: userData?.handle,
        description: userData?.description,
        image: "",
    };
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm<TProfile>({
        defaultValues: initialValues,
    });

    const handle = watch("handle");
    const description = watch("description");
    const imageFile: any = watch("image")?.[0];
    const image = imageFile ? URL.createObjectURL(imageFile) : "";

    //ACTUALIZAR DATOS DE PROFILE
    //useMutation
    const updateProfileMutation: any = useMutation({
        mutationFn: (dataProfile: TProfile) => updateProfile(dataProfile),
        onMutate: async (dataProfile) => {
            queryClient.cancelQueries({ queryKey: ["user"] });
            const previousUser = queryClient.getQueryData(["user"]);

            queryClient.setQueryData(["user"], (old: any) => {
                return { ...old, ...dataProfile };
            });
            return { previousUser };
        },

        // onError → si la petición falla, restauramos el estado anterior
        onError: (err, _, context) => {
            if (context?.previousUser) {
                queryClient.setQueryData(["users"], context.previousUser);
            }
            console.log(err);
        },
        onSuccess: (data) => {
            console.log(data);
        },
        // onSettled → se ejecuta siempre (éxito o error)
        // Refetch final para asegurar consistencia con el servidor
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["user"] });
        },
    });

    //CREAR IMAGEN DE PROFILE
    const createProfileImageMutation = useMutation({
        mutationFn: (image) => createProfileImage(image),

        onError: (err) => {
            console.log({ error: "No se pudo crear el recurso", err });
        },

        onSuccess: (data) => {
            console.log(data);
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["user"] });
        },
    });

    //ACTUALIZAR IMAGEN
    const updateProfileImageMutation = useMutation({
        mutationFn: (dataImage: DataImage) => updateProfileImage(dataImage),

        onMutate: async (dataImage) => {
            await queryClient.cancelQueries({ queryKey: ["user"] });

            const previousUser = queryClient.getQueryData(["user"]);

            queryClient.setQueryData(["user"], (old: any) => {
                return {
                    ...old,
                    profileImage: { ...old.profileImage, url: image },
                };
            });

            return { previousUser };
        },

        onError: (err, _, context) => {
            if (context?.previousUser) {
                queryClient.setQueryData(["users"], context.previousUser);
            }
            console.log({ error: "No se pudo actualizar el recurso", err });
        },
        onSuccess: (data) => {
            console.log(data);
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["user"] });
        },
    });

    useEffect(() => {
        if (userData) {
            reset({
                handle: userData.handle,
                description: userData.description,
                image: "",
            });
        }
    }, [userData, reset]);
    const onSubmit = (userData: TProfile) => {
        const { image: file, ...dataProfile } = userData;

        updateProfileMutation.mutate(dataProfile); // useMutation para actualizar datos de perfil

        if (file[0]) {
            const image = file[0];
            if (publicId) {
                //useMutation para actualizar imagen
                const dataImage = { image, publicId };
                updateProfileImageMutation.mutate(dataImage);

                return;
            } else {
                //useMutation para crear imagen si no existe

                createProfileImageMutation.mutate(image);
            }
        }
    };
    return (
        <>
            <section className="flex gap-6 flex-wrap w-full">
                <main className="min-w-[calc(60%-1.5rem)] flex-grow flex flex-col flex-wrap">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="flex flex-col  gap-y-4 h-auto bg-[#ffffff] text-slate-600 py-10 px-7 rounded-md font-semibold w-full flex-wrap"
                    >
                        <h3 className="text-center text-lg">
                            Editar Información
                        </h3>
                        <div className="flex flex-col gap-y-1 w-full">
                            <label htmlFor="Handle">Handle:</label>
                            <input
                                type="text"
                                {...register("handle", {
                                    required: "El handle es obligatorio",
                                    validate: (value) =>
                                        value.length >= 8 && value.length <= 20
                                            ? true
                                            : "Debe tener entre 8 y 20 caracteres",
                                })}
                                className="bg-[#f1f1f1e7] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                                placeholder="Handle o Nombre de Usuario"
                            />
                            {/**Alerta*/}
                            {errors.handle && (
                                <span className="text-sm text-red-500 font-extralight">
                                    ⚠️{errors.handle.message}
                                </span>
                            )}
                        </div>
                        <div className="flex flex-col gap-y-1 w-full">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                {...register("description", {
                                    required: "La descripcion es obligatoria",
                                    validate: (value) => {
                                        if (value?.trim() !== "") {
                                            return true;
                                        } else {
                                            return "Este campo no se puede enviar vacio";
                                        }
                                    },
                                })}
                                className="bg-[#f1f1f1e7] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                                placeholder="Tu description"
                            />
                            {/**Alerta*/}
                            {errors.description && (
                                <span className="text-sm text-red-500 font-extralight">
                                    ⚠️{errors.description.message}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-col gap-y-1 w-full">
                            <label htmlFor="imagen">Imagen:</label>
                            <input
                                id="imagen"
                                type="file"
                                {...register("image")}
                                className="bg-[#f1f1f1e7] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                                placeholder="Seleccionar archivo"
                            />
                            {/**Alerta*/}
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-500 rounded-md text-white w-full p-2 hover:bg-blue-600 active:shadow-inner active:shadow-blue-800"
                        >
                            GUARDAR CAMBIOS
                        </button>
                    </form>
                </main>
                <aside className="w-[calc(40%-1.5rem)] flex-grow px-4 py-8 bg-slate-900 text-white flex flex-col gap-y-9 items-center flex-wrap">
                    <header>{handle || ""}</header>
                    <main className="w-[70%]">
                        <img src={image || url || "/logo.svg"} alt="mi marca" />
                    </main>
                    <footer className="w-full text-center">
                        <p>{description || ""}</p>
                    </footer>
                </aside>
            </section>
        </>
    );
};
