import React from "react";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomCursor from "./customCursor/CustomCursor";
import { div } from "motion/react-client";

const App = () => {
  return (
    <div>
      <CustomCursor></CustomCursor>
      <div>
        <NavBar></NavBar>
        <Hero></Hero>
        <Services></Services>
        <About></About>
        <Contact></Contact>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default App;
