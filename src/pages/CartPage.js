import React from 'react'
import { Cart } from '@state_task/shared'
import { useCart } from './contexts/CartContext';

export default function CartPage() {
    const { cart, increment, decrement, removeItem, totalPrice } = useCart();
  return (
    <div><h1>CartPage</h1>
    <Cart items={cart} onAdd={increment} onSub={decrement} onRemove={removeItem} />
    <div style={{ marginTop: 8, fontWeight: 700 }}>
      Total: ${totalPrice.toFixed(2)}
    </div>
    </div>
  )
}

