
import React from "react";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Services from "./components/services";
import About from "./components/about";
import ComingSoon from "./components/comingsoon";
import Software from "./components/software"
import Footer from "./components/footer";
function App() {
  return (
    <>
      <Navbar />
      <Hero/>
       <section id="Software">
        <Software />
      </section>
     
       <section id="comingSoon">
        <ComingSoon />
      </section>
      <section id="services">
        <Services />
      </section>
      <section id="about">
        <About />
      </section>
      <Footer/>
     
    </>
  );
}

export default App;
