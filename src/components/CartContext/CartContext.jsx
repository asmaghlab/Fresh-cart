import { createContext, useContext, useEffect, useState } from "react";
import { TokenContext } from "../TokenContext/TokenContext";
import axios from "axios";

export const CartContext = createContext();


export default function CartContextProvider(props) {
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [cartDetails, setCartDetails] = useState(null);
  const { Token } = useContext(TokenContext);
const [cartId,serCartId]=useState("")
  const API_URL = "https://ecommerce.routemisr.com/api/v1/cart";
  const orderApi_URL="https://ecommerce.routemisr.com/api/v1/orders"

  useEffect(() => {
    if (Token) getCart();
  }, [Token]);

  function updateCartState(data) {
    if (data?.status === "success") {
      if (data.numOfCartItems !== undefined) {
        setNumOfCartItems(data.numOfCartItems);
      } else if (data.data?.products) {
        setNumOfCartItems(data.data.products.length);
      }
      setCartDetails(data);
    }
  }

  async function addToCart(productId) {
    try {
      const { data } = await axios.post(
        API_URL,
        { productId },
        { headers: { token: Token } }
      );
      console.log("Added to cart:", data);
      updateCartState(data);
      return data;
    } catch (err) {
      console.error("Error in addToCart:", err.response?.data || err.message);
      throw err;
    }
  }

  async function getCart() {
    try {
      const { data } = await axios.get(API_URL, {
        headers: { token: Token },
      });
      console.log("Fetched cart:", data);
      updateCartState(data);
      serCartId(data.cartId)
      return data;
    } catch (err) {
      console.error("Error in getCart:", err.response?.data || err.message);
      throw err;
    }
  }

  async function removeProduct(id) {
    try {
      const { data } = await axios.delete(`${API_URL}/${id}`, {
        headers: { token: Token },
      });
      console.log("Removed from cart:", data);
      updateCartState(data);
      return data;
    } catch (err) {
      console.error("Error in removeProduct:", err.response?.data || err.message);
      throw err;
    }
  }

  async function updateQuantity(id, count) {
  try {
    const { data } = await axios.put(
      `${API_URL}/${id}`,
      { count },
      {
        headers: {
          token: Token,
        },
      }
    )
  if (data?.status === "success") {
      setNumOfCartItems(data.numOfCartItems);
      setCartDetails(data);
    }

    return data;
  } catch (err) {
    console.error("Error updating quantity:", err.response?.data || err.message);
    throw err;
  }
}

  async function cashOnDelivery(shippingAddress) {
    const { data } = await axios.post(
      `${orderApi_URL}/${cartId}`,
      { shippingAddress },
      {
        headers: {
          token: Token,
        },
      }
    );   
  
   if(data.status=="success"){
    getCart()
   } 
    return data;
  }
  async function onlinePayment(shippingAddress) {
    const { data } = await axios.post(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:5174`,
      { shippingAddress },
      {
        headers: {
          token: Token,
        },
      }
    );   
  
  //  if(data.status=="success"){
  //   getCart()
  //  } 
    return data;
  }
  return ( <CartContext.Provider
      value={{
        numOfCartItems,
        cartDetails,
        setCartDetails,
        setNumOfCartItems,
        addToCart,
        getCart,
        removeProduct,
        updateQuantity,
        cashOnDelivery,
        onlinePayment
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
}
