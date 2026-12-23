import About from "./About";
import Contact from "./Contact";
import HeroSection from "./HeroSection";
import Navbar from "./Navbar";
import Projects from "./Projects";
import Skills from "./Skills";
import "./index.css";

const Portfolio=()=>{
     return(
        <div>
            <Navbar/>
            <HeroSection/>
            <Projects/>
            <Skills/>
            <About/>
            <Contact/>
           
        </div>
     )
}
export default Portfolio;