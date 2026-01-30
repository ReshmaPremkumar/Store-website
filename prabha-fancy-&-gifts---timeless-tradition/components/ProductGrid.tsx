
import React from 'react';
import { Product, Category } from '../types';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart }) => {
  return (
    <section id="collections" className="py-20 px-4 md:px-12 bg-[#fffdf5]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="font-serif text-3xl md:text-4xl text-[#333] mb-4">Featured Collections</h3>
          <div className="w-24 h-1 bg-[#b8860b] mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-[#b8860b]">
                  {product.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h4 className="font-serif text-xl text-gray-800 mb-2 group-hover:text-[#800000] transition-colors">
                  {product.name}
                </h4>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="bg-gray-900 text-white px-4 py-2 text-xs uppercase tracking-widest hover:bg-[#800000] transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
