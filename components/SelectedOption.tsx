import React, { useMemo, useState } from 'react'
import ModalComponents from './ModalComponents'
import ModalHeader from './ModalHeader'
import { MyContext } from '@/context/Context';
import { HandPlatter, House, Banknote, Smartphone, Copy, Check, Truck, Clock } from 'lucide-react';
import sendMessage, { cartSubtotal } from '@/functions/sendMessage';
import { Order } from '@/types/types';
import { transferData } from '@/utils/sucursales';
import {
   DELIVERY_WINDOWS,
   DELIVERY_ZONES,
   OTHER_ZONE,
   findZone,
   formatMoney,
   getCurrentWindow,
   getRatesByWindow,
   getZoneCost,
} from '@/utils/delivery';

const inputClass = "p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/10";
const sortedZones = [...DELIVERY_ZONES].sort((a, b) => a.name.localeCompare(b.name, 'es'));

export default function SelectedOption() {
   const { optionModal, setOptionModal } = MyContext();

   const handleClose = () => {
      setOptionModal(
         (optionModal === "delivery" || optionModal === "pickup") ? "" : null
      );
   };

   if (optionModal === null) return null;

   return (
      <ModalComponents handleClose={handleClose}>
         <div className='max-h-[80vh] overflow-auto'>
            {optionModal === "" && <Selected />}
            {optionModal === "delivery" && <Delivery />}
            {optionModal === "pickup" && <Pickup />}
         </div>
      </ModalComponents>
   )
}

const optionClass = `
   flex-1 flex items-center justify-center flex-col
   p-3 shadow-md rounded-xl
   bg-white cursor-pointer m-2
   hover:bg-gray-100 transition-colors
`;

const Selected = () => {
   const { setOptionModal } = MyContext();
   const handleClose = () => setOptionModal(null);

   return (
      <>
         <ModalHeader text="¿Cómo recogerá su pedido?" handleClose={handleClose} />
         <div className='flex flex-row text-black'>
            <button type="button" className={optionClass} onClick={() => setOptionModal("pickup")}>
               <HandPlatter size={48} aria-hidden="true" />
               <span className='text-center'>Recoger en restaurante</span>
            </button>
            <button type="button" className={optionClass} onClick={() => setOptionModal("delivery")}>
               <House size={48} aria-hidden="true" />
               <span className='text-center'>Entrega a domicilio</span>
            </button>
         </div>
      </>
   )
}

/** Tabla de tarifas de envio por horario; resalta el horario vigente. */
const DeliveryRates = ({ currentWindowId }: { currentWindowId?: string }) => (
   <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm">
      <h3 className="flex items-center gap-2 font-semibold text-gray-800">
         <Truck size={16} aria-hidden="true" /> Tarifas de envío
      </h3>
      <p className="text-xs text-gray-500 mt-1">El costo varía según la colonia y el horario.</p>
      <div className="mt-3 space-y-3">
         {DELIVERY_WINDOWS.map((window) => {
            const active = window.id === currentWindowId;
            return (
               <div
                  key={window.id}
                  className={`rounded-lg p-2 ${active ? 'bg-white border border-blue-300 shadow-sm' : 'opacity-70'}`}
               >
                  <p className="flex items-center gap-1 font-semibold text-gray-700">
                     <Clock size={14} aria-hidden="true" /> {window.label}
                     {active && <span className="ml-auto text-xs text-blue-600">Horario actual</span>}
                  </p>
                  <ul className="mt-1 space-y-1">
                     {getRatesByWindow(window.id).map(({ price, zones }) => (
                        <li key={price} className="text-gray-600">
                           <span className="font-bold text-gray-800">${price}:</span> {zones.join(', ')}
                        </li>
                     ))}
                  </ul>
               </div>
            );
         })}
      </div>
   </div>
);

const Delivery = () => {
   const { setOptionModal, setCartList, cartList, branch } = MyContext();
   const [form, setForm] = useState<Order>({
      type: "delivery",
      zone: "",
      address: "",
      references: "",
      name: "",
      paymentMethod: "cash",
      cashAmount: ""
   });
   const [selectedZone, setSelectedZone] = useState("");
   const [otherZone, setOtherZone] = useState("");
   const [copied, setCopied] = useState(false);
   const [error, setError] = useState("");

   // Se calcula al abrir el formulario; el horario no cambia mientras se llena.
   const currentWindow = useMemo(() => getCurrentWindow(), []);

   const subtotal = cartSubtotal(cartList);
   const zone = findZone(selectedZone);
   const deliveryCost = zone ? getZoneCost(zone, currentWindow?.id) : null;
   const total = subtotal + (deliveryCost ?? 0);

   const handleBack = () => setOptionModal("");

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (form.paymentMethod === "cash" && Number(form.cashAmount) < total) {
         setError(`El monto con el que pagas debe ser de al menos ${formatMoney(total)}.`);
         return;
      }
      setError("");
      const zoneName = selectedZone === OTHER_ZONE ? otherZone.trim() : selectedZone;
      sendMessage({ ...form, zone: zoneName, deliveryCost }, cartList, branch);
      setCartList([]);
      setOptionModal(null);
   };

   const copyToClipboard = () => {
      const text = `Banco: ${transferData.bank}\n${transferData.label}: ${transferData.account}\nBeneficiario: ${transferData.beneficiary}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
   };

   return (
      <div className='w-full'>
         <ModalHeader text="Datos de Envío" handleClose={handleBack} />
         <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2 px-1 text-black">

            <DeliveryRates currentWindowId={currentWindow?.id} />

            {!currentWindow && (
               <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-100">
                  Nuestro horario de entregas es de 1:00 a 8:00 p.m. Tu pedido se confirmará por WhatsApp.
               </p>
            )}

            <div className="flex flex-col gap-1">
               <span className="text-sm font-semibold text-gray-600">Sucursal que prepara</span>
               <p className="p-2 border border-gray-200 rounded-lg bg-gray-50 font-medium">{branch.name}</p>
            </div>

            <div className="flex flex-col gap-1">
               <label htmlFor="delivery-name" className="text-sm font-semibold text-gray-600">Nombre</label>
               <input
                  id="delivery-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="Nombre de quien recibe"
                  autoComplete="name"
                  required
               />
            </div>

            <div className="flex flex-col gap-1">
               <label htmlFor="delivery-zone" className="text-sm font-semibold text-gray-600">Colonia</label>
               <select
                  id="delivery-zone"
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  className={`${inputClass} bg-white`}
                  required
               >
                  <option value="" disabled>Selecciona tu colonia</option>
                  {sortedZones.map((z) => (
                     <option key={z.name} value={z.name}>
                        {z.name} — ${getZoneCost(z, currentWindow?.id)}
                     </option>
                  ))}
                  <option value={OTHER_ZONE}>Otra colonia (costo por confirmar)</option>
               </select>
               {selectedZone === OTHER_ZONE && (
                  <input
                     aria-label="Nombre de tu colonia"
                     type="text"
                     value={otherZone}
                     onChange={(e) => setOtherZone(e.target.value)}
                     className={`${inputClass} mt-1`}
                     placeholder="Escribe tu colonia"
                     required
                  />
               )}
            </div>

            <div className="flex flex-col gap-1">
               <label htmlFor="delivery-address" className="text-sm font-semibold text-gray-600">Dirección</label>
               <input
                  id="delivery-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className={inputClass}
                  placeholder="Calle y número"
                  autoComplete="street-address"
                  required
               />
            </div>

            <div className="flex flex-col gap-1">
               <label htmlFor="delivery-references" className="text-sm font-semibold text-gray-600">Referencias</label>
               <textarea
                  id="delivery-references"
                  rows={2}
                  value={form.references}
                  onChange={(e) => setForm({ ...form, references: e.target.value })}
                  className={`${inputClass} resize-none`}
                  placeholder="Color de casa, entre calles, portón..."
               />
            </div>

            <div className="flex flex-col gap-2">
               <span className="text-sm font-semibold text-gray-600">Método de pago</span>
               <div className="flex gap-2">
                  <button
                     type="button"
                     aria-pressed={form.paymentMethod === "cash"}
                     onClick={() => setForm({ ...form, paymentMethod: "cash" })}
                     className={`flex-1 p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${form.paymentMethod === "cash"
                        ? "bg-black text-white border-black"
                        : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                  >
                     <Banknote size={24} aria-hidden="true" />
                     <span className="text-sm font-medium">Efectivo</span>
                  </button>
                  <button
                     type="button"
                     aria-pressed={form.paymentMethod === "transfer"}
                     onClick={() => setForm({ ...form, paymentMethod: "transfer" })}
                     className={`flex-1 p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${form.paymentMethod === "transfer"
                        ? "bg-black text-white border-black"
                        : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                  >
                     <Smartphone size={24} aria-hidden="true" />
                     <span className="text-sm font-medium">Transferencia</span>
                  </button>
               </div>

               {form.paymentMethod === "cash" && (
                  <div className="mt-2 animate-fade-in">
                     <label htmlFor="delivery-cash" className="text-sm font-semibold text-gray-600">¿Con cuánto vas a pagar?</label>
                     <div className="relative mt-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                        <input
                           id="delivery-cash"
                           type="number"
                           inputMode="decimal"
                           min={0}
                           value={form.cashAmount}
                           onChange={(e) => setForm({ ...form, cashAmount: e.target.value })}
                           className={`w-full pl-7 ${inputClass}`}
                           placeholder="Ej. 200, 500..."
                           required
                        />
                     </div>
                     <p className="text-xs text-gray-400 mt-1">Llevaremos el cambio exacto.</p>
                  </div>
               )}

               {form.paymentMethod === "transfer" && (
                  <div className="mt-2 bg-gray-50 p-4 rounded-xl border border-gray-200 animate-fade-in">
                     <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800">Datos Bancarios</h4>
                        <button
                           type="button"
                           onClick={copyToClipboard}
                           className="flex items-center gap-1 text-xs bg-white border border-gray-300 px-2 py-1 rounded-md hover:bg-gray-100 transition-colors"
                        >
                           {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                           {copied ? "Copiado" : "Copiar"}
                        </button>
                     </div>
                     <div className="space-y-1 text-sm text-gray-600">
                        <p><span className="font-medium">Banco:</span> {transferData.bank}</p>
                        <p><span className="font-medium">{transferData.label}:</span> {transferData.account}</p>
                        <p><span className="font-medium">Beneficiario:</span> {transferData.beneficiary}</p>
                     </div>
                     <p className="text-xs text-amber-600 mt-3 bg-amber-50 p-2 rounded-lg border border-amber-100">
                        * Por favor mándanos captura de pantalla de la transferencia realizada.
                     </p>
                  </div>
               )}
            </div>

            <div className='flex flex-col justify-center items-end gap-1 mt-2'>
               <p className='text-sm text-gray-700'>Subtotal: <span className='font-bold'>{formatMoney(subtotal)}</span></p>
               <p className='text-sm text-gray-700'>
                  Envío:{' '}
                  <span className='font-bold'>
                     {zone ? formatMoney(deliveryCost ?? 0) : selectedZone === OTHER_ZONE ? 'por confirmar' : 'elige tu colonia'}
                  </span>
               </p>
               <p className='text-xl text-gray-700'>
                  Total: <span className='font-bold'>{formatMoney(total)}{selectedZone === OTHER_ZONE && ' + envío'}</span>
               </p>
            </div>

            {error && (
               <p role="alert" className="text-sm text-red-600 bg-red-50 p-2 rounded-lg border border-red-100">{error}</p>
            )}

            <button type="submit" className="mt-4 w-full cursor-pointer bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg">
               Confirmar Pedido
            </button>
         </form>
      </div>
   )
}

const Pickup = () => {
   const { setOptionModal, setCartList, cartList, branch } = MyContext();

   const [form, setForm] = useState<Order>({
      type: "pickup",
      timeArrive: "",
      name: "",
   });

   const handleBack = () => setOptionModal("");

   const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      sendMessage(form, cartList, branch);
      setCartList([]);
      setOptionModal(null);
   };

   return (
      <div className='w-full'>
         <ModalHeader text="Recoger en Restaurante" handleClose={handleBack} />
         <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2 px-1 text-black">

            <div className="flex flex-col gap-1">
               <span className="text-sm font-semibold text-gray-600">Sucursal</span>
               <p className="p-2 border border-gray-200 rounded-lg bg-gray-50 font-medium">{branch.name}</p>
               <p className="text-xs text-gray-500">
                  {branch.address}
               </p>
               <iframe
                  title={`Mapa de ${branch.name}`}
                  src={branch.embedded}
                  width="100%"
                  height="150"
                  loading="lazy"
               />
            </div>

            <div className="flex flex-col gap-1">
               <label htmlFor="pickup-name" className="text-sm font-semibold text-gray-600">Nombre</label>
               <input
                  id="pickup-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                  placeholder="Nombre de quien recoge"
                  autoComplete="name"
                  required
               />
            </div>

            <div className="flex flex-col gap-1">
               <label htmlFor="pickup-time" className="text-sm font-semibold text-gray-600">Hora de llegada estimada</label>
               <input
                  id="pickup-time"
                  type="time"
                  value={form.timeArrive}
                  onChange={(e) => setForm({ ...form, timeArrive: e.target.value })}
                  className={inputClass}
                  required
               />
            </div>

            <div className='flex flex-col justify-center items-end gap-1 mt-2'>
               <p className='text-xl text-gray-700'>Total a pagar: <span className='font-bold'>{formatMoney(cartSubtotal(cartList))}</span></p>
            </div>

            <button type="submit" className="mt-4 w-full cursor-pointer bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg">
               Confirmar Pedido
            </button>
         </form>
      </div>
   )
}
