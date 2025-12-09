import About from "./components/About";
import Contact from "./components/Contact";
import Cover from "./components/Cover";
import Services from "./components/Services";

function App() {
  return (
    <>

        <Cover />
        <About />
        <Services />     
        <Contact />

      <footer className="bg-black border-t border-yellow-500/50 py-8 mt-auto">
        <div className=" mx-auto px-4 sm:px-6 md:px-12 text-center">
          <p className="text-white/60 font-rajdhani text-sm sm:text-base md:text-lg">
            © 2025 Royal Machinery and Spare Parts. All rights reserved.
          </p>
          <p className="text-yellow-500 font-rajdhani text-xs sm:text-sm md:text-base mt-2 uppercase tracking-wider">
            Always Dedicated and Devoted
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
