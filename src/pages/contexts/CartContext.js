import React,{createContext,useContext,useState} from "react";
import { PRODUCTS  as Initial_Products} from "../../data/products";
const CartContext = createContext();

const PRODUCTS = [
    { id: "p1", name: "Shirt", price: 2000 ,quantity:50},
    { id: "p2", name: "T-Shirt", price: 1850 ,quantity:100},
    { id: "p3", name: "Cap", price: 1100 ,quantity:20},
    { id: "p4", name: "Jeans", price: 3500,quantity:80},
    { id: "p5", name: "Jacket", price: 15000 ,quantity:30},
    { id: "p6", name: "Shoes", price: 6000 ,quantity:20},
];

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [products,setProducts]=useState(PRODUCTS);
    const [items,setItems]=useState(0);
  
    const addItem = (item) => {
        const product = products.find((p) => p.id === item.id);
        if (!product || product.quantity === 0) return; // out of stock
    

        setProducts((prev) =>
          prev.map((p) =>
            p.id === item.id ? { ...p, quantity: p.quantity - 1 } : p
          )
        );
    
        
        const existing = cart.find((c) => c.id === item.id);
        if (existing) {
          setCart(cart.map((c) =>
            c.id === item.id ? { ...c, qty: c.qty + 1 } : c
          ));
        } else {
          setCart([...cart, { ...product, qty: 1 }]);
          setItems(items + 1);
        }
      };
    
      const removeItem = (itemId) => {
        const existing = cart.find((c) => c.id === itemId);
        if (!existing) return;
    
        
        setProducts((prev) =>
          prev.map((p) =>
            p.id === itemId ? { ...p, quantity: p.quantity + existing.qty } : p
          )
        );
    
        setCart(cart.filter((c) => c.id !== itemId));
        setItems(items - 1);
      };
    
   
      const increment = (itemId) => {
        const product = products.find((p) => p.id === itemId);
        if (!product || product.quantity === 0) return;
    
        setCart(cart.map((c) =>
          c.id === itemId ? { ...c, qty: c.qty + 1 } : c
        ));
    
        setProducts((prev) =>
          prev.map((p) =>
            p.id === itemId ? { ...p, quantity: p.quantity - 1 } : p
          )
        );
      };
    
    
      const decrement = (itemId) => {
        const existing = cart.find((c) => c.id === itemId);
        if (!existing) return;
    
        if (existing.qty === 1) {
          removeItem(itemId);
        } else {
          setCart(cart.map((c) =>
            c.id === itemId ? { ...c, qty: c.qty - 1 } : c
          ));
    
          setProducts((prev) =>
            prev.map((p) =>
              p.id === itemId ? { ...p, quantity: p.quantity + 1 } : p
            )
          );
        }
      };
    
      let totalPrice = 0;

      cart.map(c => {
        totalPrice += c.price * c.qty;
      });
  
    return (
      <CartContext.Provider value={{ items,products,cart, addItem, removeItem, increment, decrement, totalPrice }}>
        {children}
      </CartContext.Provider>
    );
  };

export const useCart = () => useContext(CartContext);