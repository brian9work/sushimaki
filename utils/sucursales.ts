import { Sucursal } from "@/types/types";

const sucursales: Sucursal[] = [
    {
        id: "centro",
        name: "Sushi Maki Sucursal Centro",
        address: "C. 16 de Septiembre 12 D, Centro, 90200 Heroica Cdad. de Calpulalpan, Tlax",
        maps: "https://www.google.com/maps/place/Sushi+Maki/@19.5891104,-98.5680517,21z/data=!4m6!3m5!1s0x85d1cd7a222f2d27:0x9daa7ee472f9dac!8m2!3d19.5891435!4d-98.5680349!16s%2Fg%2F11q3q4gwvl?entry=ttu&g_ep=EgoyMDI2MDEwNi4wIKXMDSoASAFQAw%3D%3D",
        embedded :`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d558.7629519345862!2d-98.56803832468509!3d19.5890368873474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1cd7a222f2d27%3A0x9daa7ee472f9dac!2sSushi%20Maki!5e0!3m2!1ses-419!2smx!4v1767921426883!5m2!1ses-419!2smx`,
        number: "+527491060297"
    },
    {
        id: "calvario",
        name: "Sushi Maki Calvario",
        address: "Bartolomé de Las Casas 30, El Calvario, 90205 Heroica Cdad. de Calpulalpan, Tlax.",
        maps: "https://www.google.com/maps/place/Bartolom%C3%A9+de+Las+Casas+30,+El+Calvario,+90205+Heroica+Cdad.+de+Calpulalpan,+Tlax./@19.5839914,-98.5695518,20z/data=!4m6!3m5!1s0x85d1cddf2778ac09:0xa19a84a79c4925ba!8m2!3d19.5839823!4d-98.5693772!16s%2Fg%2F11csfnw52y?entry=ttu&g_ep=EgoyMDI2MDEwNi4wIKXMDSoASAFQAw%3D%3D",
        embedded :`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d469.8764860204849!2d-98.56955183375709!3d19.583991364897287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1cddf2778ac09%3A0xa19a84a79c4925ba!2sBartolom%C3%A9%20de%20Las%20Casas%2030%2C%20El%20Calvario%2C%2090205%20Heroica%20Cdad.%20de%20Calpulalpan%2C%20Tlax.!5e0!3m2!1ses-419!2smx!4v1767921335750!5m2!1ses-419!2smx`,
        number: "+527491102337"
    }
]

// Datos para pago por transferencia (se muestran al cliente en el formulario de envio).
// OJO: verificar el numero. Una CLABE tiene 18 digitos; este tiene 16 (parece numero de tarjeta).
export const transferData = {
    bank: "BBVA",
    label: "CLABE",
    account: "4152 3141 4736 7745",
    beneficiary: "Emmanuel Roldan",
};

export default sucursales;