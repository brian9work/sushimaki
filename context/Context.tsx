"use client"
import { SaucerType } from '@/types/ResponseTypes';
import { CartList, Sucursal } from '@/types/types';
import { createContext, useContext, useEffect, useState } from 'react';

export type ModalOption = "delivery" | "pickup" | "" | null

type ContextType = {
  branch: Sucursal;
  cartList: CartList;
  setCartList: React.Dispatch<React.SetStateAction<CartList>>;
  countModal: boolean;
  setCountModal: React.Dispatch<React.SetStateAction<boolean>>;
  selectedItem: SaucerType | null;
  setSelectedItem: React.Dispatch<React.SetStateAction<SaucerType | null>>;
  cartModal: boolean;
  setCartModal: React.Dispatch<React.SetStateAction<boolean>>;
  optionModal: ModalOption;
  setOptionModal: React.Dispatch<React.SetStateAction<ModalOption>>;
}

const Context = createContext<ContextType | undefined>(undefined);

export const MyContext = () => {
  const context = useContext(Context);
  if (!context) throw new Error('MyContext debe usarse dentro de un Provider');
  return context;
};

export const Provider = ({ children, branch }: { children: React.ReactNode; branch: Sucursal }) => {
  const [cartList, setCartList] = useState<CartList>([]);
  const [countModal, setCountModal] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<SaucerType | null>(null);
  const [cartModal, setCartModal] = useState<boolean>(false);
  const [optionModal, setOptionModal] = useState<ModalOption>(null);

  // Carrito guardado por sucursal para no perderlo al recargar la pagina.
  const storageKey = `sushimaki:cart:${branch.id}`;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      // Leer localStorage solo es posible tras montar (evita desajuste de hidratacion).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setCartList(JSON.parse(saved));
    } catch {
      // Dato corrupto o storage bloqueado: empezar con carrito vacio.
    }
    setLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(cartList));
    } catch {
      // Storage lleno o bloqueado: el carrito sigue funcionando en memoria.
    }
  }, [storageKey, cartList, loaded]);

  return (
    <Context.Provider value={{
      branch,
      cartList,
      setCartList,
      countModal,
      setCountModal,
      selectedItem,
      setSelectedItem,
      cartModal,
      setCartModal,
      optionModal,
      setOptionModal,
    }}>
      {children}
    </Context.Provider>
  );
};
