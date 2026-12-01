import React, { useState } from 'react'
import ProductList from './components/ProductList'
import DarkModeToggle from './components/DarkModeToggle'
import Cart from './components/Cart'

const App = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [cartItems, setCartItems] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')

  const toggleDarkMode = () => setDarkMode((previous) => !previous)

  const addToCart = (product) => {
    setCartItems((previous) => {
      const existingItem = previous.find((item) => item.id === product.id)

      if (existingItem) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems((previous) =>
      previous.filter((item) => item.id !== productId)
    )
  }

  const appStyle = {
    minHeight: '100vh',
    padding: '1rem',
    backgroundColor: darkMode ? '#121212' : '#ffffff',
    color: darkMode ? '#f5f5f5' : '#111111',
    transition: 'background-color 0.3s, color 0.3s',
  }

  return (
    <div style={appStyle}>
      <h1>🛒 Shopping App</h1>
      <p>
        Welcome! Your task is to implement filtering, cart management, and dark
        mode.
      </p>

      <DarkModeToggle
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <label htmlFor="category">Filter by Category: </label>
      <select
        id="category"
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
      >
        <option value="all">All</option>
        <option value="Fruits">Fruits</option>
        <option value="Dairy">Dairy</option>
      </select>

      <ProductList
        selectedCategory={selectedCategory}
        addToCart={addToCart}
      />

      <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
    </div>
  )
}

export default App
