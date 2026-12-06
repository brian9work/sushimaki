export type Cart = {
   id: string
   name: string
   price: number
   quantity: number;
}

export type Sucursal = {
   id: string
   name: string
   address: string
   maps: string
   embedded: string
   number: string
}

export type Order = {
   type: "delivery" | "pickup"
   address?: string | ""
   references?: string | ""
   name: string | ""
   paymentMethod?: "cash" | "transfer"
   cashAmount?: string | ""
   timeArrive?: string | ""
   /** Nombre de la colonia elegida, o texto libre si no esta en la lista. */
   zone?: string | ""
   /** Costo de envio; null cuando la colonia no esta en la lista y se confirma por WhatsApp. */
   deliveryCost?: number | null
}

export type CartList = Cart[];