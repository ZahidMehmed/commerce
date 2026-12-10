import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FlashSale from "../components/FlashSale";
import ForYou from "../components/ForYou";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Hero  />
      <FlashSale />
      <Categories />

      <ForYou data-aos="fade-up" />
      <Footer />
    </>
  );
}
export default Home;
