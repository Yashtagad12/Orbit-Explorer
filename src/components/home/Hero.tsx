import { Sparkles, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-badge">
          <Sparkles size={15} />
          <span>YOUR GATEWAY TO THE COSMOS</span>

          <h1>
            Beyond the stars.
            <br />
            <span>Into the unknown.</span>
          </h1>
          <p className="hero-description">
            Discover extraordinary space missions, scientific breakthroughs, and
            fascinating stories from across the universe.
          </p>

          <a href="#discover" className="hero-button">
            Begin Your Journey
            <ArrowRight size={18} />
          </a>

          <div className="hero-caption">
            <span className="caption-line"></span>
            <span>EXPLORE THE UNIVERSE, ONE DISCOVERY AT A TIME</span>
          </div>
        </div>

        <div className="hero-scroll">SCROLL TO EXPLORE</div>
      </div>
    </section>
  );
};

export default Hero;
