import About from "./components/About"
import Contact from "./components/Contact";
import Cover from "./components/Cover"
import Services from "./components/Services"

function App() {

  return (
    <div>
       <Cover/>
       <About/> 
       <Services/> 
       <Contact/>
       <footer className="bg-black border-t border-yellow-500/50 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-white/60 font-rajdhani">
            © 2025 Royal Machinery and Spare Parts. All rights reserved.
          </p>
          <p className="text-yellow-500 font-rajdhani text-sm mt-2 uppercase tracking-wider">
            Always Dedicated and Devoted
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App;
