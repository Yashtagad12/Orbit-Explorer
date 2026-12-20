
import { useState } from "react";
import { Telescope, X, Menu, ArrowUpRight } from "lucide-react";
import savedCount from "../../hooks/useSavedArticles";

interface Navlink {
  label: string;
  href: string;
}

const navitems: Navlink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Discover", href: "#discover" },
  { label: "Launches", href: "#launches" },
];

const Navbar = () => {
  const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
  const { SavedCount } = savedCount();

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Brand Logo */}
        <a href="#home" className="navbar-brand">
          <Telescope size={27} strokeWidth={2.2} />

          <span>
            ORBIT<span className="brand-highlight">EXPLORER</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main navigation">
          <ul>
            {navitems.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <span className="saved-nav-count">
          {SavedCount}
</span>

        {/* Desktop CTA */}
        <a href="#discover" className="navbar-cta">
          <span>Start Exploring</span>
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setIsOpenMenu((previous) => !previous)}
          aria-label={isOpenMenu ? "Close menu" : "Open menu"}
          aria-controls="mobile-navigation"
          aria-expanded={isOpenMenu}
        >
          {isOpenMenu ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {isOpenMenu && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <ul>
            {navitems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setIsOpenMenu(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#discover"
            className="mobile-nav-cta"
            onClick={() => setIsOpenMenu(false)}
          >
            Start Exploring
            <ArrowUpRight size={17} />
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
