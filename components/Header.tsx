import { MyContext } from '@/context/Context';
import { ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

export default function Header() {
  const { cartList, setCartModal, branch } = MyContext();
  const itemCount = cartList.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className='fixed top-0 left-0 w-full z-50 flex items-center justify-between p-4 py-2 bg-white  shadow-md'>
      <div className='flex flex-row items-center justify-center'>
        <Image
          src={"/logo.png"}
          alt="SushiMaki Logo"
          width={512}
          height={512}
          className='w-16 h-16 object-contain'
        />
        <div className='flex flex-col'>
          <h1 className='font-bold text-2xl text-gray-800 leading-tight'>SushiMaki</h1>
          <Link href="/" className='text-xs text-blue-600 hover:underline'>
            {branch.name} · Cambiar sucursal
          </Link>
        </div>
      </div>
      <button
        type="button"
        aria-label={`Abrir carrito (${itemCount} artículos)`}
        className="flex flex-row items-center gap-2 cursor-pointer rounded-md bg-blue-600 px-3 py-2 text-sm font-medium hover:bg-blue-800"
        onClick={() => setCartModal(true)}
      >
        <span className='text-xl text-white'>{itemCount}</span>
        <ShoppingCart className='inline-block mr-2 text-white' size={16} aria-hidden="true" />
      </button>
    </div>
  )
}

