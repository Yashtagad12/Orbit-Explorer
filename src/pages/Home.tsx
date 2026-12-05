import Navbar from "../components/comman/Navbar";
import Footer from "../components/comman/Footer";

import Hero from "../components/home/Hero";
import DiscoverySection from "../components/home/DiscoverySection";
const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
};

export default Home;
