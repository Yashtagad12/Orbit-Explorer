
import { Sparkles, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-panel">

          {/* Left side: Main heading */}
          <div className="hero-left">
            <div className="hero-badge">
              <Sparkles size={15} />
              <span>YOUR GATEWAY TO THE COSMOS</span>
            </div>

            <h1>
              Beyond the stars.
              <br />
              <span>Into the unknown.</span>
            </h1>
          </div>

          {/* Right side: Description and action */}
          <div className="hero-right">
            <p className="hero-description">
              Discover extraordinary space missions, scientific
              breakthroughs, and fascinating stories from across
              the universe.
            </p>

            <a href="#discover" className="hero-button">
              <span>Begin Your Journey</span>
              <ArrowRight size={18} />
            </a>

            <div className="hero-caption">
              <span className="caption-line"></span>
              <span>
                EXPLORE THE UNIVERSE, ONE DISCOVERY AT A TIME
              </span>
            </div>
          </div>

          {/* Decorative side label */}
          <div className="hero-side-label">
            ORBIT EXPLORER — DISCOVER WHAT LIES BEYOND
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll">
          SCROLL TO EXPLORE
        </div>
      </div>
    </section>
  );
};

export default Hero;
