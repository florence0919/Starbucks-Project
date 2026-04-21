import React from "react";
import { useCart } from "../context/CartContext";
import Button from "../components/Button";

const CartPage = () => {
  const { cart } = useCart();

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

const sendCart = async () => {
  const cartDatas = {
    items: cart,
    total: total,
    title:"little cat",
  };

  console.log("CartItems:", cartDatas.items);
  console.log("cartTotal:", cartDatas.total);
  

  try {
    const response = await fetch("http://localhost:5000/api/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cartDatas)
    });

    const data = await response.json();
    if (data) {
         console.log(cartDatas);
      alert("Message sent successfully");
    } else {
      alert("Failed to send message");
    }
  } catch (error) {
    console.log("error", error);
  }
};
  return (
    <div className="h-screen w-full bg-blue-300 px-25">
      <h1 className="text-2xl font-bold text-center">Cart</h1>

      <div className="h-full w-full bg-emerald-400 p-5 flex flex-col items-center">
        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div
                key={index}
                className="bg-white w-150 h-25 p-3 m-2 rounded flex justify-around items-center"
              >
                {item.img ? (
                  <img src={item.img} className="h-20" />
                ) : (
                  <div className="h-20 w-20 bg-gray-300 flex items-center justify-center">
                    No Image
                  </div>
                )}

                <h2 className="text-xl">{item.title}</h2>
                <p className="text-xl">${item.price}</p>
              </div>
            ))}

            <h2 className="text-2xl font-bold mt-4 bg-emerald-400">
              Total: ${total}
            </h2>
          </>
        )}

        <Button onClick={sendCart}>Checkout</Button>
      </div>
    </div>
  );
};

export default CartPage;