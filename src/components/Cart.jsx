import React from 'react'

const Cart = ({ cartItems = [], removeFromCart }) => {
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <div>
      <h2>Shopping Cart</h2>
      <p>Cart Total: {totalItems}</p>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} is in your cart. Quantity: {item.quantity}
            <button
              type="button"
              onClick={() => removeFromCart(item.id)}
              style={{ marginLeft: '0.5rem' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Cart
