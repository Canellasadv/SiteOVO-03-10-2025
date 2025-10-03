import React, { useState } from 'react';
import { Package, ShoppingBag } from 'lucide-react';

const SinglePurchase = () => {
  const [quantities, setQuantities] = useState({ eggs15: 1, eggs30: 1 });

  const updateQuantity = (product: 'eggs15' | 'eggs30', quantity: number) => {
    if (quantity >= 1) {
      setQuantities(prev => ({ ...prev, [product]: quantity }));
    }
  };

  const products = [
    {
      id: 'eggs15' as const,
      name: 'Cartela com 15 ovos',
      unitPrice: 11,
      image: 'https://i.ibb.co/7tZYYwCW/15-ovos.png',
      icon: Package
    },
    {
      id: 'eggs30' as const,
      name: 'Cartela com 30 ovos',
      unitPrice: 22,
      image: 'https://i.ibb.co/fYSY2FML/30-ovos.png',
      icon: ShoppingBag
    }
  ];

  const getWhatsAppMessage = (product: typeof products[0], quantity: number) => {
    const total = product.unitPrice * quantity;
    const quantityText = quantity === 1 ? '1 cartela' : `${quantity} cartelas`;
    return `Olá! Gostaria de comprar ${quantityText} ${product.name.toLowerCase()} (R$${total.toFixed(2).replace('.', ',')}).`;
  };

  return (
    <section id="compra-unica" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Faça seu pedido
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Faça sua compra e receba ovos frescos na sua casa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {products.map((product, index) => {
            const IconComponent = product.icon;
            const quantity = quantities[product.id];
            const totalPrice = product.unitPrice * quantity;
            
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ring-4 ring-primary ring-opacity-50"
              >
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <IconComponent size={28} />
                  </div>
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-48 h-48 object-cover rounded-lg mx-auto mb-6 shadow-md"
                  />
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <div className="text-lg text-gray-600 mb-2">R$ {product.unitPrice.toFixed(2).replace('.', ',')} cada</div>
                  
                  {/* Quantity Selector */}
                  <div className="flex items-center justify-center space-x-4 mb-4">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="w-10 h-10 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center font-bold text-gray-700 transition-colors"
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-800">{quantity}</div>
                      <div className="text-sm text-gray-600">
                        {quantity === 1 ? 'cartela' : 'cartelas'}
                      </div>
                    </div>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="w-10 h-10 bg-primary hover:bg-orange-600 text-white rounded-full flex items-center justify-center font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="text-3xl font-bold text-primary mb-6">
                    R$ {totalPrice.toFixed(2).replace('.', ',')}
                  </div>
                  
                  <div className="space-y-2 mb-8 text-gray-600">
                    <p className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>Ovos frescos do dia</span>
                    </p>
                    <p className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>Entrega rápida</span>
                    </p>
                    <p className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>Qualidade garantida</span>
                    </p>
                    <p className="flex items-center justify-center space-x-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span>Entrega em Serrinha dos Pintos e Martins</span>
                    </p>
                  </div>
                  
                  <a
                    href={`https://wa.me/5584999153631?text=${encodeURIComponent(getWhatsAppMessage(product, quantity))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-primary text-white py-4 rounded-full font-semibold hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    COMPRAR AGORA
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default SinglePurchase;