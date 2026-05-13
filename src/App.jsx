import { useState } from 'react'
import ProductList from "./ProductList";
import CartView from "./CartView";
import './App.css'

function App() {

  return (
    <>
      <h1>El Store</h1>

      <ProductList />
      <CartView />
    </>
  )
}

export default App
