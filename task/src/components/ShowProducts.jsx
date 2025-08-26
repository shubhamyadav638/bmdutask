import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/slice/slice";

function ShowProducts() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);
  const intervalRefs = useRef({});
  const [currentSlides, setCurrentSlides] = useState({});

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  const handleMouseEnter = (productId, imagesLength) => {
    if (intervalRefs.current[productId]) clearInterval(intervalRefs.current[productId]);
    intervalRefs.current[productId] = setInterval(() => {
      setCurrentSlides((prev) => ({
        ...prev,
        [productId]: (prev[productId] + 1) % imagesLength,
      }));
    }, 1000);
  };

  const handleMouseLeave = (productId) => {
    if (intervalRefs.current[productId]) clearInterval(intervalRefs.current[productId]);
  };

  const handleDotClick = (productId, idx) => {
    setCurrentSlides((prev) => ({ ...prev, [productId]: idx }));
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4 bg-slate-500">
      {items.map((product) => {
        const images = product.variants[0]?.images || [];
        const current = currentSlides[product._id] || 0;

        return (
          <div
            key={product._id}
            className="bg-white rounded-xl shadow-md hover:bg-slate-300 hover:shadow-white transition-all duration-500 overflow-hidden cursor-pointer underline"
            onMouseEnter={() => handleMouseEnter(product._id, images.length)}
            onMouseLeave={() => handleMouseLeave(product._id)}
          >
            <div className="relative w-full h-48">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.title}-${index}`}
                  className={`absolute top-0 left-0 w-full h-full object-contain transition-opacity duration-500 ${index === current ? "opacity-100" : "opacity-0"
                    }`}
                />
              ))}

              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleDotClick(product._id, idx)}
                    className={`w-2 h-2 rounded-full ${idx === current ? "bg-blue-600" : "bg-gray-300"
                      }`}
                  ></button>
                ))}
              </div>
            </div>

            <div className="p-2">
              <h2 className="text-sm font-medium text-gray-800 line-clamp-2">
                {product.title}
              </h2>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                {product.description}
              </p>
              <div className="flex justify-between items-center mt-2 text-sm font-semibold text-gray-700">
                <span>{product.variants[0]?.specifications?.size || "N/A"}</span>
                <span className="text-blue-600">₹{product.variants[0]?.price}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ShowProducts;
