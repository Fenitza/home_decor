import { useState } from 'react'
import './App.css'
import Layout from './components/Layout'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Layout>
        <div className="home">
          <h1>Welcome to Home Decor Store</h1>
          <p>Discover a wide range of home decor products to enhance your living space.</p>
        </div>
        <div className="products">
          
          <div className="product-list">
            <h2>Featured Products</h2>

            
          </div>
          <div className="cart">
            <h2>Shopping Cart</h2>
          </div>
        </div>
      </Layout>
    </>
  )
}

export default App
