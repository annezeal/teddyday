import FloatingHearts from "./components/FloatingHearts";
import Hero from "./components/Hero";
import WhyTeddy from "./components/WhyTeddy";
import LoveLetter from "./components/LoveLetter";
import Promise from "./components/Promise";
import Surprise from "./components/Surprise";
import "./App.css";

function App() {
  return (
    <>
      <FloatingHearts />
      <div className="divider"></div>

      <Hero />
      <div className="divider"></div>

      <WhyTeddy />
      <div className="divider"></div>

      <LoveLetter />
      <div className="divider"></div>

      <Promise />
      <div className="divider"></div>

      <Surprise />
    </>
    
  );
}


export default App;
