
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import GiftAssistant from './components/GiftAssistant';
import Cart from './components/Cart';
import { PRODUCTS } from './constants';
import { CartItem, Product } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onAssistantClick={() => setIsAssistantOpen(true)}
      />
      
      <main className="flex-grow">
        <Hero />
        
        <ProductGrid 
          products={PRODUCTS} 
          onAddToCart={handleAddToCart} 
        />

        <section id="contact" className="py-20 bg-white border-t border-gray-100">
           <div className="max-w-4xl mx-auto px-4 text-center">
             <h3 className="font-serif text-3xl mb-8">Visit Our Boutique</h3>
             <p className="text-gray-500 mb-12">Experience the elegance in person at our flagship store.</p>
             <div className="grid md:grid-cols-3 gap-8 text-sm uppercase tracking-widest text-gray-700">
               <div>
                 <p className="font-bold text-[#b8860b] mb-2">Location</p>
                 <p>Main Bazaar, Heritage Lane<br />City Center, India</p>
               </div>
               <div>
                 <p className="font-bold text-[#b8860b] mb-2">Hours</p>
                 <p>Mon-Sat: 10AM - 9PM<br />Sun: 11AM - 7PM</p>
               </div>
               <div>
                 <p className="font-bold text-[#b8860b] mb-2">Contact</p>
                 <p>+91 98765 43210<br />hello@prabhafancy.com</p>
               </div>
             </div>
           </div>
        </section>
      </main>

      <footer className="bg-[#111] text-white/50 py-10 px-4 text-center text-xs uppercase tracking-widest">
        <p className="mb-4">© 2026 Prabha Fancy & Gifts. All Rights Reserved.</p>
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-[#b8860b]">Privacy Policy</a>
          <a href="#" className="hover:text-[#b8860b]">Terms of Service</a>
          <a href="#" className="hover:text-[#b8860b]">Shipping Info</a>
        </div>
      </footer>

      <GiftAssistant 
        isOpen={isAssistantOpen} 
        onClose={() => setIsAssistantOpen(false)} 
      />

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {/* Floating AI Bubble for Mobile */}
      <button 
        onClick={() => setIsAssistantOpen(true)}
        className="fixed bottom-6 right-6 md:hidden bg-[#b8860b] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-2xl animate-bounce"
      >
        ✨
      </button>
    </div>
  );
};

export default App;
