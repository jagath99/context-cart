import React from 'react'
import { ItemCard } from '@state_task/shared'
import { useCart } from './contexts/CartContext'

export default function Home() {
    const { products, addItem } = useCart();
  return (
    <div>
        <h1>Items</h1>
        {products?.map(p => <ItemCard key={p?.id} item={p} onAdd={addItem} />)}
    </div>
  )
}
