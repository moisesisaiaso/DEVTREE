import { Flex, Switch } from "@radix-ui/themes";
import { useEffect, useState } from "react";
import type { User } from "../../../types";
import { z } from "zod"; // libreria para validar urls
import {
    socialMediaStyles,
    type ISocialMedia,
    type SocialMediaProps,
} from "./interfaces";
import { toast } from "sonner";

export const SocialMediaInput = ({
    socialMedia,
    formData,
    setFormData,
}: SocialMediaProps) => {
    const [dataSocial, setDataSocial] = useState<ISocialMedia>(socialMedia); // ESTADO LOCAL CON VALOR DE CAMPO NAME POR DEFECTO
    const [isValidUrl, setIsValidUrl] = useState(false); //para habilitar o deshabilitar boton switch

    const getAllSocialMedia = formData.social_Media;

    const existSocial = getAllSocialMedia.filter(
        (social) => social.name === socialMedia.name
    );

    useEffect(() => {
        if (existSocial.length !== 0) {
            setDataSocial(existSocial[0]);
            setIsValidUrl(true);
        }
    }, []);

    //ACTUALIZA EL CAMPO ENABLED DEL ESTADO LOCAL
    const handleSwitch = (checked: boolean) => {
        setDataSocial((prev) => {
            return { ...prev, enabled: checked };
        });

        //actualizacion optimista del User , actualizando solo el campo enabled  de social_Media
        const updateSocial = getAllSocialMedia.map((social) =>
            social.name === socialMedia.name
                ? { ...dataSocial, enabled: checked }
                : social
        );
        setFormData((prev: User) => {
            return {
                ...prev,
                social_Media: updateSocial,
            };
        });
    };

    // ACTUALIZA EL CAMPO URL DEL ESTADO LOCAL
    const handleUrl = (e: any) => {
        //validacion de url con la libreria de zod
        const schema = z.object({
            url: z.string().url(),
        });
        const isValid = schema.safeParse({ url: e.target.value }).success;

        setIsValidUrl(isValid);

        //si es una url valida entonces solo manda la url a dataSocial
        if (isValid) {
            setDataSocial((prev) => {
                return { ...prev, url: e.target.value };
            });
        } else {
            // si no es una url valida, manda la url pero enabled debe estar en false ya que si anteriormente era una url valida y estaba habilidata enabled: true, si se modifica la url y ya no es valida se va a bloquear el switch pero internamente dataSocial va a tener u enabled: true lo que puede dar error cuando la url se vuelva valida nuevamente ya que por defecto va a estar habilitada pero no se va a mostrar por que el switch no llamo a la funcion handleSwitch que genera la actualizacion optimista para mostrar la card de la redSocial enabled
            setDataSocial((prev) => {
                return { ...prev, url: e.target.value, enabled: false };
            });
        }
    };

    //GUARDA O ACTUALIZA DATOS DE SOCIAL MEDIA CUANDO ES URL VALIDA, ELIMINA DATOS EXISTENTE SI LA URL YA NO ES VALIDA
    useEffect(() => {
        //solo si es una url valida entonces se puede enviar a formData para guardar
        if (isValidUrl) {
            //existSocial.length si es igual 0 significa que no existe una url para esta red social de lo contrario si encontro la red social, ya que en la base de datos solo se guarda una red social si contiene una url valida
            if (!existSocial.length) {
                //como no existe una url para esta red social entonces creamos
                getAllSocialMedia.push(dataSocial);
            } else {
                //como ya existe una url para esta red social entonces actualizamos
                const updateSocial = getAllSocialMedia.map((social: any) =>
                    social.name === dataSocial.name ? dataSocial : social
                );
                setFormData((prev: User) => {
                    return { ...prev, social_Media: updateSocial };
                });
            }
        }

        // si la red social existe pero su url ya no es valida a causa de modificacion del input, entonces actualiza el estado de formData para quitar de la lista
        if (existSocial.length && !isValidUrl) {
            const updateSocial = getAllSocialMedia.filter(
                (social: any) => social.name !== dataSocial.name
            );
            setFormData((prev: User) => {
                return { ...prev, social_Media: updateSocial };
            });
        }
    }, [isValidUrl]);

    //notificacion de url invalida
    const notifyIsInvalid = () => {
        toast.warning("La URL no es válida");
    };

    useEffect(() => {
        if (!isValidUrl && existSocial?.length && dataSocial.url)
            notifyIsInvalid();
    }, [isValidUrl]);

    //Obtengo los estilos desde socialMediaStyles para la red social que se renderiza
    const socialMediaStyle = socialMediaStyles[socialMedia.name];
    return (
        <>
            <div
                className={` ${socialMediaStyle?.bg} flex justify-center items-center h-8 w-8  text-center  rounded-[45rem] text-white `}
            >
                <i
                    className={`${socialMediaStyle?.icon} ${socialMediaStyle?.stylesIcon}`}
                />
            </div>

            <input
                type="text"
                className="flex-grow-[1] w-10  flex-shrink  border border-gray-300 p-1 px-2 h-7 focus:outline-none focus:ring-0 focus:border focus:border-gray-400"
                value={dataSocial.url}
                onChange={handleUrl}
            />

            <Flex onClick={() => !isValidUrl && notifyIsInvalid()}>
                <Switch
                    style={{ pointerEvents: isValidUrl ? "auto" : "none" }} // permite que el contenedor capture el click cuando este deshabilitado
                    color="cyan"
                    defaultChecked
                    className="w-auto"
                    checked={dataSocial.enabled}
                    onCheckedChange={handleSwitch}
                    disabled={!isValidUrl}
                />
            </Flex>
        </>
    );
};
