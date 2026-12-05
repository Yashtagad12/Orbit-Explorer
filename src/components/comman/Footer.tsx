import { Telescope, GitBranch, ArrowUpRight } from "lucide-react";

const Footer = () => {

  const date = new Date();
  const currentyear = date.getFullYear();
  
  return (
    <footer className="footer" id="about">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <Telescope size={23} />
            <span>
              ORBIT<span className="brand-highlight">EXPLORER</span>
            </span>
          </div>
          <p>
            Bringing the wonders of the universe closer, one discovery at a
            time.
          </p>
        </div>

        <div className="footer-links">
          <span className="footer-heading">EXPLORE</span>

          <a href="#home">Home</a>
          <a href="#discover">Discover</a>
          <a href="#about">About</a>
        </div>

        <div className="footer-social">
          <span className="footer-heading">CONNECT</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GitBranch size={20} />
            GitHub
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p> © {currentyear} </p>

        <span>Orbit Explorer. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
