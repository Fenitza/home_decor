import '../App.css'

export const Cart = ({ cart, onUpdateQuantity, onRemoveItem }) => {
    
    const grandTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  return (
    cart.length === 0 ? (
      <div className="cart">  
        <h2>Shopping Cart</h2>
        <p>Your cart is currently empty.</p>
      </div>
    ) : (
      <div className="cart">  
        <h2>Shopping Cart</h2>
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString('en-IN')} x {item.quantity}</p>
                <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} disabled={item.quantity === 1}>-</button>
                <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                <button onClick={() => onRemoveItem(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
        <p><strong>Grand Total: ₹{grandTotal.toLocaleString('en-IN')}</strong></p>
      </div>
    )
  )
}
