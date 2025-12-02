import {
    socialMediaStyles,
    type ISocialMedia,
} from "../pages/LinkTreeView/components/interfaces";

export const SocialMediaCard = ({
    socialMediaEnabled,
}: {
    socialMediaEnabled: ISocialMedia;
}) => {
    //Obtengo los estilos desde socialMediaStyles para la red social que se renderiza
    const socialMediaStyle = socialMediaStyles[socialMediaEnabled.name];
    return (
        <div className="mt-0 mx-auto bg-white w-full p-2 rounded-md text-slate-900 font-medium flex flex-wrap gap-x-2 items-center">
            <div
                className={` ${socialMediaStyle?.bg} flex justify-center items-center h-8 w-8  text-center  rounded-[45rem] text-white `}
            >
                <i
                    className={`${socialMediaStyle?.icon} ${socialMediaStyle?.stylesIcon}`}
                />
            </div>
            <a href="#" className="flex-grow text-center pr-8">
                {socialMediaEnabled.name}
            </a>
        </div>
    );
};
