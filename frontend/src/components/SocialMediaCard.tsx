export const SocialMediaCard = ({
    socialMediaLink,
}: {
    socialMediaLink: string;
}) => {
    return (
        <div className="mt-0 mx-auto bg-white w-full p-2 rounded-md text-slate-900 font-medium">
            <a href="#">{socialMediaLink}</a>
        </div>
    );
};
