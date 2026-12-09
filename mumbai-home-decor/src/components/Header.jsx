import "../App.css"

export const Header = () => {
  return (
    <header className="header">
        <div className="header_logo">
            <img src="/logo.png" alt="Home Decorr Store Logo" />
            {/* <h1>Willow & Wood</h1> */}
        </div>
        <nav className="header_nav">   
        <ul className="nav_links">
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/cart">Cart</a></li>
        </ul>
    </nav>
</header>
    )
}