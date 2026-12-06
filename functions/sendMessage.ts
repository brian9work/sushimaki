import { CartList, Order, Sucursal } from "@/types/types";
import { formatMoney } from "@/utils/delivery";

export const cartSubtotal = (cartList: CartList) =>
    cartList.reduce((total, item) => total + item.price * item.quantity, 0);

/** Arma el texto del pedido (sin codificar) para WhatsApp. */
export function buildOrderMessage(data: Order, cartList: CartList, branch: Sucursal): string {
    const subtotal = cartSubtotal(cartList);
    const lines: string[] = [
        "*Hola, me gustaría ordenar*",
        "",
        ...cartList.map(item => `- ${item.name} x${item.quantity} = ${formatMoney(item.price * item.quantity)}`),
        "",
    ];

    if (data.type === "delivery") {
        const cost = data.deliveryCost;
        lines.push(
            `Subtotal: ${formatMoney(subtotal)}`,
            cost == null
                ? "Envío: *por confirmar* (colonia fuera de la lista)"
                : `Envío: ${formatMoney(cost)}`,
            cost == null
                ? `El *total* del pedido es: *${formatMoney(subtotal)} + envío*`
                : `El *total* del pedido es: *${formatMoney(subtotal + cost)}*`,
            "",
            "Tipo de pedido: *Entrega a domicilio*",
            `*Sucursal que prepara:* ${branch.name}`,
            `*Colonia:* ${data.zone}`,
            `*Dirección de entrega:* ${data.address}`,
            `*Referencias:* ${data.references || "-"}`,
            `*Nombre del cliente:* ${data.name}`,
            `*Método de pago:* ${data.paymentMethod === "cash" ? "Efectivo" : "Transferencia"}`,
        );
        if (data.paymentMethod === "cash" && data.cashAmount) {
            lines.push(`*Paga con:* $${data.cashAmount}`);
        }
    } else {
        lines.push(
            `El *total* del pedido es: *${formatMoney(subtotal)}*`,
            "",
            "Tipo de pedido: *Recoger en restaurante*",
            `*Sucursal:* ${branch.name}`,
            `*A nombre de:* ${data.name}`,
            `*Hora de llegada:* ${data.timeArrive}`,
        );
    }

    lines.push("", "¡Gracias!");
    return lines.join("\n");
}

/** Abre WhatsApp con el pedido dirigido al numero de la sucursal. */
const sendMessage = (data: Order, cartList: CartList, branch: Sucursal) => {
    const phone = branch.number.replace(/\D/g, "");
    const text = encodeURIComponent(buildOrderMessage(data, cartList, branch));
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
};

export default sendMessage;
