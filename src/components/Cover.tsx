import cover from "../assets/cover.jpg";
import logo from "../assets/logo.png";

const Cover: React.FC = () => {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black backdrop-blur-sm border-b border-yellow-500/80">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <img src={logo} alt="Royal Machinery and Spare Parts" className="h-12" />
          <div className="hidden md:flex gap-8 text-white font-rajdhani text-lg">
            <a href="#home" className="text-white hover:text-yellow-500 transition-colors">Home</a>
            <a href="#about" className="text-white hover:text-yellow-500 transition-colors">About</a>
            <a href="#services" className="text-white hover:text-yellow-500 transition-colors">Services</a>
            <a href="#contact" className="text-white hover:text-yellow-500 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
        <div
        id="home"
        className="w-screen relative min-h-screen flex items-center justify-center overflow-hidden"
        >
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
            <img
            src={cover}
            alt="Industrial Machinery"
            className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/80"></div>
        </div>

        {/* Hero Content */}
        <div className="w-full px-4 sm:px-6 md:px-12 lg:px-24 z-10 text-center pt-24 md:pt-28 animate-fade-in">
            <img
            src={logo}
            alt="Royal Machinery"
            className="mx-auto h-24 sm:h-32 mb-6 sm:mb-8 animate-scale-in"
            />
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-rajdhani font-bold text-white mb-4 sm:mb-6">
            ROYAL MACHINERY
            </h1>
            <div className="h-1 w-24 sm:w-32 bg-yellow-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-lg sm:text-xl md:text-2xl text-yellow-500 font-rajdhani uppercase tracking-wider mb-4 sm:mb-6">
            Always Dedicated and Devoted
            </p>
            <p className="text-sm sm:text-base md:text-xl text-white/80 font-barlow mb-6 sm:mb-12">
            Your trusted partner for premium machinery and spare parts solutions
            </p>
            <button className="bg-yellow-500 text-black hover:bg-yellow-500/90 font-rajdhani text-sm sm:text-base md:text-lg px-4 sm:px-6 py-2 sm:py-3 luxury-shadow rounded-none">
            Explore Our Services
            </button>
        </div>
        </div>
    </>
  );
};

export default Cover;
