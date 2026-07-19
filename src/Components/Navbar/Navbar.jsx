import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { useContext, useState } from "react";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const { getCartCount } = useContext(ShopContext);

  const [showSearch, setShowSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">

        <Link to="/" className="logo">
          <h2>SHOPEMATE</h2>
        </Link>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/collection" onClick={() => setMenuOpen(false)}>
              Collection
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" onClick={() => setMenuOpen(false)}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </NavLink>
          </li>
        </ul>

        <div className="nav-icons">

          <FaSearch
            onClick={() => setShowSearch(!showSearch)}
          />

          <Link to="/login">
            <FaUser />
          </Link>

          <Link to="/cart" className="cart-icon">
            <FaShoppingCart />
            <span>{getCartCount()}</span>
          </Link>

          <div
            className="menu-icon"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </div>

        </div>

      </nav>

      {showSearch && (
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
          />
        </div>
      )}
    </>
  );
};

export default Navbar;