import { useState } from "react";
import { Telescope, X, Menu } from "lucide-react";

interface Navlink {
  label: string;
  href: string;
}
const navitems: Navlink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Discover", href: "#discover" },
];

const Navbar = () => {
  const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-brand">
          <Telescope size={25} />
          <span>
            ORBIT<span className="brand-highlight">EXPLORER</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <ul>
            {navitems.map((item, index) => (
              <li key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            ;
          </ul>
        </nav>
        <a href="#discover" className="navbar-cita">
          Start Exploring
        </a>
        {/* Mobile menu button */}
        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setIsOpenMenu((isOpenMenu) => !isOpenMenu)}
          aria-label={isOpenMenu ? "Close Menu" : "Open Menu"}
          aria-controls="mobile-navigation"
          aria-expanded={isOpenMenu}
        >
          {isOpenMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {isOpenMenu && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <ul>
            {navitems.map((item, index) => (
              <li key={index}>
                <a href={item.href} onClick={() => setIsOpenMenu(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            ;
          </ul>
          <a href="#discover" onClick={() => setIsOpenMenu(false)}>
            Start Exploring
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
