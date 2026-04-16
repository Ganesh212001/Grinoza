import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import MissionVision from "./pages/MissionVision";
import Marketing from "./pages/Marketing";
import Organization from "./pages/Organization";
import Philosophy from "./pages/Philosophy";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />

      <section id="home"><Home /></section>
      <section id="about"><About /></section>
      <section id="mission"><MissionVision /></section>
      <section id="marketing"><Marketing /></section>
      <section id="organization"><Organization /></section>
      <section id="philosophy"><Philosophy /></section>
      <section id="contact"><Contact /></section>

      <Footer />
    </>
  );
}

export default App;