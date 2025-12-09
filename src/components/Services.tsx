import { Package, Settings, Wrench } from "lucide-react";

const Services:React.FC = () => {
    return(
        <div className="w-full bg-black/95 py-20 font-rajdhani">
            <div className="w-full mx-auto px-4s sm:px-12 md:px-20 lg:px-32 xl:px-40 ">
                <div className="mx-auto text-center animate-fade-in">
                    <h1 className="text-6xl md:text-6xl sm:text-5xl text-white font-bold mb-6"> OUR SERVICES</h1>
                    <div className="w-24 h-1 mx-auto bg-yellow-500 leading-relaxed mb-12"></div>

                    <div className="grid md:grid-cols-3 max-w-6xl mx-auto  items-stretch gap-8 ">

                        <div className="flex flex-col h-full items-start justify-start text-left bg-gray-600/10 border-[1px] border-yellow-500/70 p-8 hover:border-yellow-500 transition-all duration-300 hover:-translate-y-2 animate-fade-in">
                            <div className="w-16 h-16 rounded-sm flex items-center justify-center mb-6 bg-yellow-500/10">
                                <Settings size={32} className="text-yellow-500"/>
                            </div>
                            <h2 className="text-xl font-rajdhani font-bold text-white mb-4"> Premium Machinery</h2>
                            <p className="text-white/70 leading-relaxed text-sm">
                                Access to top-tier industrial machinery from leading global manufacturers. Each piece of equipment is carefully selected for quality and reliability.
                            </p>
                        </div>

                        <div className="flex flex-col h-full items-start justify-start text-left bg-gray-600/10 border-[1px] border-yellow-500/70 p-8 hover:border-yellow-500 transition-all duration-300 hover:-translate-y-2 animate-fade-in">
                            <div className="w-16 h-16 rounded-sm flex items-center justify-center mb-6 bg-yellow-500/10">
                                <Package size={32} className="text-yellow-500"/>
                            </div>
                            <h2 className="text-xl font-rajdhani font-bold text-white mb-4"> Genuine Spare Parts </h2>
                            <p className="text-white/70 leading-relaxed text-sm">
                                Comprehensive inventory of authentic spare parts for all major machinery brands. Fast delivery and guaranteed compatibility.
                            </p>
                        </div>

                        <div className="flex flex-col h-full items-start justify-start text-left bg-gray-600/10 border-[1px] border-yellow-500/70 p-8 hover:border-yellow-500 transition-all duration-300 hover:-translate-y-2 animate-fade-in">
                            <div className="w-16 h-16 rounded-sm flex items-center justify-center mb-6 bg-yellow-500/10">
                                <Wrench size={32} className="text-yellow-500"/>
                            </div>
                            <h2 className="text-xl font-rajdhani font-bold text-white mb-4"> Expert Consultation </h2>
                            <p className="text-white/70 leading-relaxed text-sm">
                                Professional guidance from our experienced team. We help you choose the right equipment and parts for your specific needs.
                            </p>
                        </div>

                    </div>

                </div>    
            </div>
        </div>
    )
}

export default Services;