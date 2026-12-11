import { useState } from 'react'
import './App.css'
import Layout from './components/Layout'
import { ProductCard } from './components/ProductCard'
import { Cart } from './components/Cart'
import products from './data/Products'

function App() {
  const [cart, setCart] = useState([]);

  const onAddToCart = (product) => {
   setCart((prevCart) => {
      const exists= prevCart.find((item) => item.id === product.id);
      if(exists){
        return prevCart.map((item) => 
          item.id === product.id ? {...item, quantity: item.quantity + 1} : item
        );
      } else {
        return [...prevCart, {...product, quantity: 1}];
      }
    });
  };

  const onUpdateQuantity = (id, newQuantity) => {
        setCart((prevCart) => {
            if (newQuantity <= 0) {
                return prevCart.filter((item) => item.id !== id);
            } else {
                return prevCart.map((item) =>
                    item.id === id ? { ...item, quantity: newQuantity } : item
                );
            }
        });
    }

    const onRemoveItem = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    }



  return (
    <>
      <Layout> 
        <div className="home">
              <h1>Welcome to Home Decor Store</h1>
              <p>Discover a wide range of home decor products to enhance your living space.</p>
        </div>
        <div className="products"> 
          <div className="product-list">
            <div className="product-grid">
              {products.map((product) =>(
                <ProductCard 
                key = {product.id}
                product = {product}
                onAddToCart={onAddToCart}
                />
              ))}
              
            </div>  
          </div>
          
        </div>
        <div className="cart-container">
            <Cart 
            cart={cart}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
            />
          </div>
      </Layout>
    </>
  )
}

export default App
