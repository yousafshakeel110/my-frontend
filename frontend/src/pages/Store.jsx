import React, { useState, useEffect } from "react";
import axios from "axios";
import { ShoppingCart, Star, Filter } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Store = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "CAD & Revit Templates",
    "AI Prompt Packs",
    "3D Render Presets",
    "Branding Kits",
    "E-books"
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
    } catch (error) {
      toast.error("Failed to load products");
    }
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleCheckout = (product) => {
    toast.success(`Added ${product.title} to cart! (Mock checkout)`);
    setTimeout(() => {
      toast.info("In production, this would redirect to Stripe/Gumroad checkout.");
    }, 1000);
  };

  return (
    <div className="store-page pt-24">
      {/* Header */}
      <section className="section-padding bg-gradient-to-br from-purple-50 to-pink-50" data-testid="store-header">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="store-heading">
            Digital Product <span className="text-gradient">Store</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Premium templates, AI tools, and resources to supercharge your architectural workflow
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b" data-testid="category-filter">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                data-testid={`category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white" data-testid="products-section">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="product-card bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col"
                data-testid={`product-card-${product.id}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  {product.popular && (
                    <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      Trending
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs text-blue-600 font-semibold mb-2">{product.category}</span>
                  <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                    <Button
                      onClick={() => setSelectedProduct(product)}
                      className="btn-primary"
                      data-testid={`buy-btn-${product.id}`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Buy Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-2xl" data-testid="checkout-modal">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Complete Purchase</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4 mt-4">
              <div className="flex gap-4">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-32 h-32 object-cover rounded-lg"
                />
                <div className="flex-grow">
                  <h3 className="text-xl font-bold mb-2">{selectedProduct.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{selectedProduct.description}</p>
                  <span className="text-2xl font-bold text-blue-600">${selectedProduct.price}</span>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h4 className="font-bold mb-4">Payment Details (Mock)</h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full px-4 py-3 border rounded-lg"
                    data-testid="card-number-input"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="px-4 py-3 border rounded-lg"
                      data-testid="expiry-input"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="px-4 py-3 border rounded-lg"
                      data-testid="cvv-input"
                    />
                  </div>
                </div>
              </div>
              <Button
                onClick={() => handleCheckout(selectedProduct)}
                className="w-full btn-primary text-lg py-6"
                data-testid="complete-purchase-btn"
              >
                Complete Purchase - ${selectedProduct.price}
              </Button>
              <p className="text-sm text-gray-500 text-center">
                Mock checkout for demo purposes. In production, integrated with Stripe/Gumroad.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Store;