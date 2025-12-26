
import React from 'react';
import { CartItem } from '../types';
import { TrashIcon } from './Icons';

interface CartItemCardProps {
  item: CartItem;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item, updateQuantity, removeItem }) => {
  return (
    <div className="flex items-center gap-6 p-6 bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-[32px] transition-all hover:border-purple-500/50 group">
      <div className="relative flex-shrink-0">
        <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-[24px] bg-slate-800 border border-slate-700" />
        <div className="absolute inset-0 bg-purple-600/10 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      
      <div className="flex-grow">
        <h3 className="text-xl font-black text-white tracking-tight">{item.name}</h3>
        <p className="text-sm text-slate-400 font-medium line-clamp-1 mt-1">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-black text-purple-500">${item.price.toLocaleString()}</span>
          <div className="flex items-center gap-4 bg-slate-950/50 rounded-2xl px-4 py-2 border border-slate-800">
            <button 
              onClick={() => updateQuantity(item.id, -1)}
              className="w-6 h-6 flex items-center justify-center hover:text-purple-500 transition-colors font-black text-xl"
            >-</button>
            <span className="w-6 text-center text-sm font-black text-white">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.id, 1)}
              className="w-6 h-6 flex items-center justify-center hover:text-purple-500 transition-colors font-black text-xl"
            >+</button>
          </div>
        </div>
      </div>

      <button 
        onClick={() => removeItem(item.id)}
        className="p-3 text-slate-600 hover:text-red-500 transition-all hover:bg-red-500/10 rounded-2xl"
      >
        <TrashIcon />
      </button>
    </div>
  );
};

export default CartItemCard;
