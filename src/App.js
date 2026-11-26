import React from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/projects/Projects.js";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App container-xl">
      <Navbar />
      <main>
        <Header />
        <About />
        <hr />
        <Skills />
        <hr />
        <Projects />
        <hr />
        <Contact />
      </main>
      <hr />
      <Footer />
    </div>
  );
}

export default App;
