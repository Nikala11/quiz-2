import React from 'react'
import { useStore } from "./Store";

const CartView = () => {
  const { cart, totalPrice } = useStore();

  return (
    <div className="cart">
      <h2>Cart View</h2>

        { cart.length === 0 ? (<p>კალათა ცარიელია</p>) : 
            (
                <>
                    {
                        cart.map((item, index) => (
                            <div key={index} className="cart-item">
                            <p>{item.title}</p>
                            <p>{item.price} ₾</p>
                            </div>
                        ))
                    }
                    <h3>Total: {totalPrice} ₾</h3>
                </>
            )
        }
    </div>
  );
};

export default CartView;
