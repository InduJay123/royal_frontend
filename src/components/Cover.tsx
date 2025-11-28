import cover from "../assets/cover.jpg"
import logo from "../assets/logo.png"
const Cover:React.FC = () => {
    return(
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-500/50">
                <div className="container mx-auto px-32 py-1 flex items-center justify-between">
                <img src={logo} alt="Royal Machinery and Spare Parts" className="h-20" />
                <div className="hidden md:flex gap-8 text-white font-rajdhani text-lg">
                    <a href="#home" className="text-white hover:text-yellow-500  transition-colors">Home</a>
                    <a href="#about" className="text-white hover:text-accent transition-colors">About</a>
                    <a href="#services" className="text-white hover:text-accent transition-colors">Services</a>
                    <a href="#contact" className="text-white hover:text-accent transition-colors">Contact</a>
                </div>
                </div>
            </nav>
            <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src={cover} alt="Industrial Machinery" className="w-full h-full object-cover opacity-30"/>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black"></div>
                </div>
                
                <div className="container mx-auto px-6 z-10 text-center pt-20 animate-fade-in">
                    <img src={logo} alt="Royal Machinery" className="h-32 mx-auto mb-8 animate-scale-in"/>
                    <h1 className="text-7xl md:text-8xl font-rajdhani font-bold text-white mb-6">ROYAL MACHINERY</h1>
                    <div className="h-1 w-32 bg-yellow-500 mx-auto mb-6"></div>
                    <p className="text-2xl md:text-3xl text-yellow-500 font-rajdhani uppercase tracking-wider mb-8">
                    Always Dedicated and Devoted
                    </p>
                    <p className="text-xl text-white/80 font-rajdhani max-w-2xl mx-auto mb-12 font-barlow">
                    Your trusted partner for premium machinery and spare parts solutions
                    </p>
                    <button className="bg-yellow-500 text-black hover:bg-yellow-500/90 font-rajdhani text-lg px-6 py-2 luxury-shadow rounded-none">
                    Explore Our Services
                    </button>
                </div>
            </section>

        </>
    )
}

export default Cover;