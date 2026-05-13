import { createContext, useContext, useState } from "react";

const Store = createContext();

export const StoreProvider = ({ children }) => {
  const [products] = useState([
    {
      id: 1,
      title: "iPhone 15",
      price: 3200,
      image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-16-finish-select-202409-6-1inch-pink?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1723677131415",
    },
    {
      id: 2,
      title: "MacBook Pro",
      price: 6200,
      image: "https://www.techadvisor.com/wp-content/uploads/2023/02/Apple-MacBook-Pro-M2-2023_review_5.jpg?quality=50&strip=all",
    },
    {
      id: 3,
      title: "AirPods",
      price: 850,
      image: "https://images.pexels.com/photos/3921847/pexels-photo-3921847.jpeg?cs=srgb&dl=pexels-readymade-3921847.jpg&fm=jpg",
    },
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Store.Provider
        value={{products, cart, addToCart, totalPrice }}>
        {children}
    </Store.Provider>
  );
};

export const useStore = () => useContext(Store);
