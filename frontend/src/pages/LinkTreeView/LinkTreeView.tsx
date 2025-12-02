import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { User } from "../../types";
import { SocialMediaCard } from "../../components/SocialMediaCard";
import { SocialMediaInput } from "./components/SocialMediaInput";
import { useEffect, useState } from "react";
import type { ISocialMedia } from "./components/interfaces";
import { updateSocialMedia } from "../../api/DevTreeAPI";

export const LinkTreeView = () => {
    const queryClient = useQueryClient();

    const user: User = queryClient.getQueryData(["user"])!;

    const [formData, setFormData] = useState<User>(user);

    let url: string | undefined;
    if (formData?.profileImage) {
        url = formData?.profileImage.url;
    }
    useEffect(() => {
        if (user) setFormData(user);
    }, [user]);

    const socialMediaList: ISocialMedia[] = [
        { name: "Facebook", url: "", enabled: false },
        { name: "Github", url: "", enabled: false },
        { name: "Instagrame", url: "", enabled: false },
        { name: "X", url: "", enabled: false },
        { name: "Youtube", url: "", enabled: false },
        { name: "Linkedin", url: "", enabled: false },
        { name: "Whatsaap", url: "", enabled: false },
        { name: "Tiktok", url: "", enabled: false },
    ];

    const socialMediaEnabledList = formData.social_Media?.filter(
        (social) => social.enabled === true
    );

    console.log(formData);
    console.log(socialMediaEnabledList);

    const updateSocialMediaMutation = useMutation({
        mutationFn: updateSocialMedia,
        onMutate: async () => {
            await queryClient.cancelQueries({ queryKey: ["user"] });

            const previousUser = queryClient.getQueryData(["user"]);

            queryClient.setQueryData(["user"], () => {
                return formData;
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
            queryClient.invalidateQueries({ queryKey: ["user"] });
        },

        onSettled: () => {
            const user: User = queryClient.getQueryData(["user"])!;
            setFormData(user);
        },
    });

    const handleSubmit = () => {
        const socialMedia = formData.social_Media;
        updateSocialMediaMutation.mutate(socialMedia);
    };

    return (
        <section className="flex gap-6 flex-wrap w-full">
            <main className="min-w-[calc(60%-1.5rem)] flex-grow flex flex-col flex-wrap">
                <ul className="flex flex-col gap-y-4 flex-wrap w-full">
                    {socialMediaList.map((socialMedia, i) => (
                        <li
                            key={i}
                            className="w-full p-2 min-h-14  bg-white flex gap-x-3 justify-center items-center flex-wrap"
                        >
                            <SocialMediaInput
                                socialMedia={socialMedia}
                                formData={formData}
                                setFormData={setFormData}
                            />
                        </li>
                    ))}
                </ul>
                <button
                    className="p-2 w-full bg-sky-500 hover:bg-sky-600 active:shadow-inner active:shadow-sky-700 font-semibold mt-4 text-white"
                    onClick={handleSubmit}
                >
                    Agregar link
                </button>
            </main>
            <aside className="w-[calc(40%-1.5rem)] flex-grow px-4 py-8 bg-slate-900 text-white flex flex-col gap-y-9 items-center  flex-wrap ">
                <header>{formData?.handle}</header>
                <main className="w-[70%]">
                    <img
                        src={url || "/logo.svg"}
                        alt="mi marca"
                        className="mx-auto"
                    />
                </main>
                <footer className="w-full  flex flex-col items-center gap-y-2">
                    <p className="mb-4 text-center">{formData?.description}</p>

                    {socialMediaEnabledList?.length !== 0 &&
                        socialMediaEnabledList.map((socialMediaEnabled, i) => (
                            <SocialMediaCard
                                socialMediaEnabled={socialMediaEnabled}
                                key={i}
                            />
                        ))}
                </footer>
            </aside>
        </section>
    );
};
