import Hero from "../Components/Hero/Hero";
import LatestCollection from "../Components/LatestCollection/LatestCollection";
import BestSeller from "../Components/BestSeller/BestSeller";
import Newsletter from "../Components/Newsletter/Newsletter";

const Home = () => {
  return (
    <>
      <Hero />
      <LatestCollection />
      <BestSeller />
      <Newsletter />
    </>
  );
};

export default Home;