

import { useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { productsApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Star, Heart, ChevronLeft, ChevronRight, X } from "lucide-react";
import { formatEuro } from "@/lib/currency";
import { ProductCard } from "@/components/store/ProductCard";


export default function ProductPage() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [fullscreen, setFullscreen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageTransition, setImageTransition] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [activeTab, setActiveTab] = useState("Description");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  // Touch state for swipe
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // TanStack Query for product
  const {
    data: product,
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => productsApi.getById(id!),
    enabled: !!id,
  });

  // TanStack Query for related products
  const {
    data: relatedProductsData,
  } = useQuery({
    queryKey: ["relatedProducts", id],
    queryFn: () => productsApi.getRelated(id!),
    enabled: !!id,
  });
  const relatedProducts = relatedProductsData?.products || [];

  // Support both array of image URLs and array of image objects, and productImages from API
  let productImages: string[] = [];
  if (Array.isArray(product?.images) && product.images.length > 0) {
    if (typeof product.images[0] === 'string') {
      productImages = product.images;
    } else if (product.images[0] && product.images[0].imageUrl) {
      productImages = product.images.map((img: any) => img.imageUrl);
    }
  } else if (Array.isArray(product?.productImages) && product.productImages.length > 0) {
    productImages = product.productImages.map((img: any) => img.imageUrl);
  }
  // Fallback: if no images, use a placeholder
  if (!productImages || productImages.length === 0) {
    productImages = ["/placeholder.svg"];
  }

  // Add to Cart functionality
  const addToCart = () => {
    if (!product) return;
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    // Check if product with same id and size already exists
    const existingIdx = cart.findIndex((item: any) => item.id === product.id && item.size === selectedSize);
    if (existingIdx > -1) {
      cart[existingIdx].quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        imageUrl: productImages[0],
        size: selectedSize,
        quantity: 1,
      });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    navigate('/cart');
  };
  const rating = Number(product?.rating) || 0;
  const reviewCount = product?.reviews || 0;

  const nextImage = () => {
    setImageTransition(true);
    setTimeout(() => {
      setSelectedImage((prev) => (prev + 1) % productImages.length);
      setImageTransition(false);
    }, 200);
  };

  const prevImage = () => {
    setImageTransition(true);
    setTimeout(() => {
      setSelectedImage((prev) => (prev - 1 + productImages.length) % productImages.length);
      setImageTransition(false);
    }, 200);
  };

  // Touch handlers for swipe (main carousel)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          nextImage(); // swipe left
        } else {
          prevImage(); // swipe right
        }
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Touch handlers for swipe (fullscreen modal)
  const fsTouchStartX = useRef<number | null>(null);
  const fsTouchEndX = useRef<number | null>(null);
  const handleFsTouchStart = (e: React.TouchEvent) => {
    fsTouchStartX.current = e.touches[0].clientX;
  };
  const handleFsTouchMove = (e: React.TouchEvent) => {
    fsTouchEndX.current = e.touches[0].clientX;
  };
  const handleFsTouchEnd = () => {
    if (fsTouchStartX.current !== null && fsTouchEndX.current !== null) {
      const diff = fsTouchStartX.current - fsTouchEndX.current;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          nextImage(); // swipe left
        } else {
          prevImage(); // swipe right
        }
      }
    }
    fsTouchStartX.current = null;
    fsTouchEndX.current = null;
  };

  const scrollThumbnails = (direction: 'up' | 'down') => {
    if (thumbnailsRef.current) {
      const scrollAmount = 100;
      thumbnailsRef.current.scrollBy({
        top: direction === 'down' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500">Loading...</div>
    );
  }
  if (error || !product) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">{(error as any)?.message || "Product not found"}</div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Fullscreen Modal rendered at root level, outside main grid */}
        {fullscreen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
            onTouchStart={handleFsTouchStart}
            onTouchMove={handleFsTouchMove}
            onTouchEnd={handleFsTouchEnd}
          >
            <button
              className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 rounded-full"
              onClick={() => setFullscreen(false)}
            >
              <X className="w-7 h-7 text-white" />
            </button>
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 rounded-full disabled:opacity-50"
              onClick={prevImage}
              disabled={productImages.length <= 1 || selectedImage === 0}
            >
              <ChevronLeft className="w-8 h-8 text-white" />
            </button>
            <img
              src={productImages[selectedImage]}
              alt="Fullscreen product"
              className={`max-h-[90vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl transition-all duration-300 ease-in-out ${imageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
              onError={e => (e.currentTarget.src = "/placeholder.svg")}
              draggable={false}
            />
            <button
              className="absolute right-6 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 rounded-full disabled:opacity-50"
              onClick={nextImage}
              disabled={productImages.length <= 1 || selectedImage === productImages.length - 1}
            >
              <ChevronRight className="w-8 h-8 text-white" />
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Responsive Image Carousel */}
          <div className="relative lg:col-span-3 flex flex-col-reverse lg:flex-row gap-4 lg:gap-6">
            {/* Thumbnails: horizontal on mobile, vertical on desktop */}
            {productImages.length > 1 && (
              <div
                className="flex lg:flex-col flex-row gap-2 lg:gap-3 items-center justify-center py-2 overflow-x-auto lg:overflow-x-visible"
                ref={thumbnailsRef}
              >
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    onMouseEnter={() => setSelectedImage(idx)}
                    className={`border-2 rounded-lg overflow-hidden w-16 h-16 flex items-center justify-center transition-all duration-200 focus:outline-none ${selectedImage === idx ? 'border-black ring-2 ring-primary' : 'border-gray-200 hover:border-primary'}`}
                    style={{ background: '#fff', minWidth: '4rem', minHeight: '4rem' }}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="object-cover w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}
            {/* Main Image Carousel with swipe */}
            <div className="flex-1 relative">
              <div
                className="relative bg-white rounded-2xl overflow-hidden aspect-square group touch-pan-x"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <img 
                  src={productImages[selectedImage]} 
                  alt="Main product image" 
                  className={`w-full h-full object-cover transition-all duration-300 ease-in-out group-hover:scale-105 cursor-zoom-in select-none ${imageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
                  onClick={() => setFullscreen(true)}
                  onError={e => (e.currentTarget.src = "/placeholder.svg")}
                  draggable={false}
                />
                {/* Image overlay with gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                {/* Navigation Chevrons - Bottom Right (hide on mobile) */}
                <div className="absolute bottom-6 right-6 hidden sm:flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <button
                    onClick={prevImage}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={productImages.length <= 1 || selectedImage === 0}
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={productImages.length <= 1 || selectedImage === productImages.length - 1}
                  >
                    <ChevronRight className="w-5 h-5 text-gray-700" />
                  </button>
                </div>
              </div>
            </div>
          </div>



          {/* Right Side - Product Details */}
          <div className="flex flex-col lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 flex-1">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    {product.stock}+ Sold
                  </span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                    <span className="font-medium ml-1">{rating.toFixed(1)}</span>
                    <span className="text-gray-500">({reviewCount} reviews)</span>
                  </div>
                </div>
              </div>
              

              {/* Price Section */}
              <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-4xl font-bold text-gray-900">{formatEuro(product.price)}</span>
                  {product.comparePrice && (
                    <div className="flex flex-col">
                      <span className="text-lg text-gray-500 line-through">{formatEuro(product.comparePrice)}</span>
                      <span className="text-sm font-semibold text-red-500 bg-red-100 px-2 py-1 rounded-full">
                        {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% OFF
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">Select Size</span>
                    <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Size Guide</button>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    {product.sizes.map((size: string) => (
                      <button
                        key={size}
                        className={`px-6 py-3 rounded-xl border-2 font-medium transition-all duration-200 ${
                          selectedSize === size 
                            ? 'bg-black text-white border-black shadow-lg transform scale-105' 
                            : 'border-gray-200 hover:border-gray-400 hover:shadow-md hover:bg-gray-50'
                        }`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-4 mb-8">
                <button className="w-full py-4 bg-gradient-to-r from-black to-gray-800 text-white rounded-xl font-semibold hover:from-gray-800 hover:to-black transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
                  Buy Now
                </button>
                <button
                  className="w-full py-4 border-2 border-gray-300 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 transform hover:scale-[1.02]"
                  onClick={addToCart}
                >
                  Add to Cart
                </button>
              </div>

              {/* Social Actions */}
              <div className="flex justify-center gap-8 pt-6 border-t border-gray-100">
                {/* Chat button removed */}
                <button 
                  className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors duration-200 group"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart className={`w-5 h-5 group-hover:scale-110 transition-transform duration-200 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                  <span className="font-medium">Wishlist</span>
                </button>
                {/* Share button removed */}
              </div>
            </div>
          </div>
        


      {/* Related Products Section */}
      
      </div>

    {/* Product Details Tabs - now truly full width below grid */}
    <div className="w-full px-2 sm:px-6 mt-12">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-screen-2xl mx-auto">
        <div className="flex border-b border-gray-100">
          {["Description"].map((tab) => (
            <button
              key={tab}
              className={`flex-1 px-6 py-4 font-semibold transition-all duration-200 ${
                activeTab === tab 
                  ? 'border-b-3 border-black text-black bg-white' 
                  : 'text-gray-500 hover:text-gray-700 bg-gray-50/50 hover:bg-gray-50'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="p-8 w-full">
          {activeTab === "Description" && (
            <div className="space-y-6 w-full">
              <div>
                <h3 className="font-bold text-xl mb-4 text-gray-900">Product Details</h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>
              {product.features && Array.isArray(product.features) && product.features.length > 0 && (
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-gray-900">Key Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {product.features.map((feature: string, i: number) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-black rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
       
       
      </div>
       
      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-12 space-x-4">
              {relatedProducts.map((related) => {
                // Cart logic for related products
                const cart = JSON.parse(localStorage.getItem('cart') || '[]');
                const cartItem = cart.find((item: any) => item.id === related.id && item.size === related.size);
                return (
                  <ProductCard
                    key={related.id}
                    product={{
                      ...related,
                      price: formatEuro(related.price)
                    }}
                    onClick={() => navigate(`/products/${related.id}`)}
                    cartItem={cartItem}
                    addToCart={() => {
                      const newCart = [...cart];
                      const existingIdx = newCart.findIndex((item: any) => item.id === related.id && item.size === related.size);
                      if (existingIdx > -1) {
                        newCart[existingIdx].quantity += 1;
                      } else {
                        let imageUrl = '';
                        if (Array.isArray(related.images) && related.images.length > 0) {
                          if (typeof related.images[0] === 'string') {
                            imageUrl = related.images[0];
                          } else if (related.images[0] && related.images[0].imageUrl) {
                            imageUrl = related.images[0].imageUrl;
                          }
                        } else if (Array.isArray(related.productImages) && related.productImages.length > 0 && related.productImages[0].imageUrl) {
                          imageUrl = related.productImages[0].imageUrl;
                        }
                        newCart.push({
                          id: related.id,
                          name: related.name,
                          brand: related.brand,
                          price: parseFloat(related.price),
                          imageUrl: imageUrl || '/placeholder.svg',
                          size: related.size,
                          quantity: 1,
                        });
                      }
                      localStorage.setItem('cart', JSON.stringify(newCart));
                      window.dispatchEvent(new Event('cart-updated'));
                      toast({
                        title: 'Added to Cart',
                        description: `${related.name} has been added to your cart.`,
                      });
                    }}
                    updateCartQuantity={(delta) => {
                      const newCart = [...cart];
                      const idx = newCart.findIndex((item: any) => item.id === related.id && item.size === related.size);
                      if (idx > -1) {
                        newCart[idx].quantity = Math.max(1, newCart[idx].quantity + delta);
                        localStorage.setItem('cart', JSON.stringify(newCart));
                        window.dispatchEvent(new Event('cart-updated'));
                        toast({
                          title: 'Cart Updated',
                          description: `${related.name} quantity updated.`,
                        });
                      }
                    }}
                  />
                );
              })}
            </div>
        </div>
      )}
      </div>
      </div>
  </div>
  
  );
}