
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col fade-in">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-serif text-2xl text-gray-800">Your Shopping Bag</h3>
          <button onClick={onClose} className="text-xl">✕</button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 mb-4">Your bag is empty.</p>
              <button 
                onClick={onClose}
                className="text-[#b8860b] font-medium underline underline-offset-4"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b border-gray-50 pb-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-grow">
                  <h4 className="font-medium text-gray-800 text-sm">{item.name}</h4>
                  <p className="text-gray-500 text-xs mb-2">₹{item.price.toLocaleString()}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-gray-200 rounded text-xs">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="px-2 py-1 hover:bg-gray-100">-</button>
                      <span className="px-2 py-1 border-x border-gray-200">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="px-2 py-1 hover:bg-gray-100">+</button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-[10px] text-red-500 uppercase tracking-widest font-bold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-[#fffdf5] border-t border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600 font-medium">Subtotal</span>
              <span className="text-xl font-bold">₹{total.toLocaleString()}</span>
            </div>
            <button className="w-full bg-[#800000] text-white py-4 uppercase tracking-[0.2em] font-bold text-sm hover:bg-[#b8860b] transition-colors">
              Checkout Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
