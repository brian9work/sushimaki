import React from 'react'
import { MenuType } from '../types/ResponseTypes';
import menu from '../mock/menu.json';
import { ChevronDown } from 'lucide-react';
import { MyContext } from '@/context/Context';

export default function Menu() {
  return (
    <div className='w-full'>
      <div className='w-11/12 max-w-[900px] mx-auto py-5'>
        {menu.data.map((category) => (
          <Category key={category.id} category={category} />
        ))}
      </div>
    </div>
  )
}

const Category = ({ category }: { category: MenuType['data'][0] }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const panelId = `category-${category.id}`;

  return (
    <div className='bg-white mb-2 rounded-3xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl'>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        className='w-full text-left flex flex-row justify-between items-center p-3 cursor-pointer bg-white hover:bg-gray-50 transition-colors duration-300 select-none'
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <span className={`w-1.5 h-6 rounded-full transition-colors duration-300 ${isOpen ? 'bg-blue-500' : 'bg-gray-300'}`}></span>
          {/* Imagen externa: next/image requeriria configurar remotePatterns */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={category.source}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            className='w-12 h-12 object-contain'
          />
          <h2
            className='uppercase font-extrabold text-lg md:text-2xl text-gray-800 tracking-tight'
            style={{ fontFamily: 'var(--font-josefin-sans)' }}
          >
            {category.name}
          </h2>
        </div>

        <div className={`p-2 rounded-full bg-gray-50 text-gray-500 transition-transform duration-500 ${isOpen ? 'rotate-180 bg-blue-50 text-blue-500' : ''}`}>
          <ChevronDown size={22} aria-hidden="true" />
        </div>
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className='animate-fade-in'
      >
        <div className="p-2 space-y-2 pb-4">
          {category.saucerList.map((saucer) => (
            <Saucer key={saucer.id} saucer={saucer} />
          ))}
        </div>
      </div>
    </div>
  )
}

const Saucer = ({ saucer }: { saucer: MenuType['data'][0]['saucerList'][0] }) => {
  const { setCountModal, setSelectedItem } = MyContext();

  return (
    <button
      type="button"
      className='w-full text-left group cursor-pointer p-4 rounded-2xl flex items-center justify-between gap-4 hover:bg-gray-50 transition-all duration-200 border border-transparent hover:border-gray-100'
      onClick={() => {
        setSelectedItem(saucer);
        setCountModal(true);
      }}
    >
      <div className='flex-1'>
        <h3 className='font-bold text-gray-900 text-lg mb-1 group-hover:text-blue-600 transition-colors'>{saucer.name}</h3>
        <p className='text-gray-500 text-sm line-clamp-2 leading-relaxed font-medium'>
          {saucer.description || "Delicioso platillo preparado con los mejores ingredientes de la casa."}
        </p>
      </div>

      <div className='flex flex-col items-end gap-2 shrink-0'>
        <span className='font-bold text-lg text-blue-500'>${saucer.price.toFixed(2)}</span>
        <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-300 shadow-lg" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
      </div>
    </button>
  )
}
