import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "KL University Hoodie",
    price: "₹799",
    shortDesc: "Comfortable cotton hoodie.",
    image: "https://via.placeholder.com/200",
    fullDesc:
      "This KL University branded hoodie is made from 100% premium cotton. Available in multiple sizes.",
  },
  {
    id: 2,
    name: "KL University Mug",
    price: "₹299",
    shortDesc: "Ceramic coffee mug.",
    image: "https://via.placeholder.com/200",
    fullDesc:
      "Enjoy your favorite beverage in this stylish KL University ceramic mug with a glossy finish.",
  },
];

function KLStore() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">KL University Store</h1>

      {/* Product List */}
      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded-lg shadow cursor-pointer hover:bg-gray-50"
            onClick={() => setSelectedProduct(product)}
          >
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p>{product.price}</p>
            <p className="text-sm text-gray-600">{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg max-w-md">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full rounded"
            />
            <h2 className="text-xl font-bold mt-2">{selectedProduct.name}</h2>
            <p className="text-gray-600">{selectedProduct.fullDesc}</p>
            <p className="font-semibold mt-2">{selectedProduct.price}</p>

            <button
              onClick={() => setSelectedProduct(null)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default KLStore;
