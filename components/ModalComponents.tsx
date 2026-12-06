import React, { useEffect } from 'react'

export default function ModalComponents({ handleClose, children }: { handleClose: () => void, children: React.ReactNode }) {
   // Cerrar con Escape y bloquear el scroll de la pagina mientras el modal esta abierto.
   useEffect(() => {
      const onKeyDown = (e: KeyboardEvent) => {
         if (e.key === 'Escape') handleClose();
      };
      document.addEventListener('keydown', onKeyDown);
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
         document.removeEventListener('keydown', onKeyDown);
         document.body.style.overflow = previousOverflow;
      };
   }, [handleClose]);

   return (
      <div className='
         bg-black/60
         backdrop-blur-sm
         fixed z-50 left-0 top-0
         w-full min-h-svh
         flex justify-center items-center
         transition-opacity duration-300
      '>
         <div className="absolute inset-0" onClick={handleClose} aria-hidden="true"></div>
         <div
            role="dialog"
            aria-modal="true"
            className='
               bg-white rounded-3xl
               w-11/12 max-w-md
               shadow-2xl z-10
               flex flex-col
               overflow-hidden animate-slide-in max-h-[90vh]
               p-3
            '
         >
            {children}
         </div>
      </div>
   )
}
