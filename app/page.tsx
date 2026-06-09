import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution1 from "./components/Solution1";
import Solution2 from "./components/Solution2";
import Solution3 from "./components/Solution3";
import UserPool from "./components/UserPool";
import HowItWorks from "./components/HowItWorks";
import RotationPromo from "./components/RotationPromo";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution1 />
        <Solution2 />
        <Solution3 />
        <UserPool />
        <HowItWorks />
        <RotationPromo />
      </main>
      <Footer />
    </>
  );
}
