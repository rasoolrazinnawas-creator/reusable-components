
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">StyleStore</h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
      </div>

      <button className="nav-button">
        Shop Now
      </button>
    </nav>
  );
}

export default Navbar;
