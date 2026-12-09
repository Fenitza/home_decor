import "../App.css"

export const Header = () => {
  return (
    <header className="header">
        <div className="header_logo">
            <img src="/logo.png" alt="Home Decorr Store Logo" />
        </div>
        <nav className="header_nav">   
        <ul className="nav_links">
            <li><a href="/">Home</a></li>
            <li><a href="/">Cart</a></li>
        </ul>
    </nav>
</header>
    )
}