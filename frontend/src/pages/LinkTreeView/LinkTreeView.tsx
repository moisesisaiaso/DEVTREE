import { useQueryClient } from "@tanstack/react-query";
import type { User } from "../../types";
import { SocialMediaCard } from "../../components/SocialMediaCard";
import {
    SocialMediaInput,
    type ISocialMedia,
} from "./components/SocialMediaInput";

export const LinkTreeView = () => {
    const queryClient = useQueryClient();

    const user: User = queryClient.getQueryData(["user"])!;

    let url: string | undefined;
    if (user?.profileImage) {
        url = user?.profileImage.url;
    }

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

    const socialMediaLinks = user.social_Media;

    return (
        <section className="flex gap-6 flex-wrap w-full">
            <main className="min-w-[calc(60%-1.5rem)] flex-grow flex flex-col flex-wrap">
                <ul className="flex flex-col gap-y-4 flex-wrap w-full">
                    {socialMediaList.map((socialMedia, i) => (
                        <li
                            key={i}
                            className="w-full p-2 h-14 bg-white flex gap-x-3 justify-center items-center flex-wrap"
                        >
                            <SocialMediaInput socialMedia={socialMedia} />
                        </li>
                    ))}
                </ul>
                <button className="p-2 w-full bg-sky-500 hover:bg-sky-600 active:shadow-inner active:shadow-sky-700 font-semibold mt-4 text-white">
                    Agregar link
                </button>
            </main>
            <aside className="w-[calc(40%-1.5rem)] flex-grow px-4 py-8 bg-slate-900 text-white flex flex-col gap-y-9 items-center  flex-wrap ">
                <header>{user.handle}</header>
                <main className="w-[70%]">
                    <img
                        src={url || "/logo.svg"}
                        alt="mi marca"
                        className="mx-auto"
                    />
                </main>
                <footer className="w-full text-center flex flex-col items-center gap-y-2">
                    <p className="mb-4">{user.description}</p>

                    {socialMediaLinks.map((socialMediaLink, i) => (
                        <SocialMediaCard
                            socialMediaLink={socialMediaLink}
                            key={i}
                        />
                    ))}
                </footer>
            </aside>
        </section>
    );
};
