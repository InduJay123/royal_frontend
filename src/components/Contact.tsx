import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const Contact:React.FC = () => {

    const [success, setSuccess] = useState("");

    const sendMail = async (e) => {
    e.preventDefault();

    const formData = {
        name: e.target.name.value,
        email: e.target.email.value,
        phone: e.target.phone.value,
        company: e.target.company.value,
        message: e.target.message.value
    };

    const res = await fetch(`${import.meta.env.VITE_API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (data.success) {
        setSuccess("Message sent successfully!");
        e.target.reset();
    } else {
        setSuccess("Failed to send message.");
    }
};


    return(
        <div className="bg-black/90 py-20 font-rajdhani">
            <div className="container mx-auto px-6 ">
                <div className="mx-auto text-center animate-fade-in">
                    <h1 className="text-5xl md:text-5xl sm:text-4xl text-white font-bold mb-6"> GET IN TOUCH</h1>
                    <div className="w-24 h-1 mx-auto bg-yellow-500 leading-relaxed mb-8"></div>
                    <p className="text-md mb-8 text-gray-300">Ready to elevate your operations? Contact us today for premium machinery solutions.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    <div className="space-y-4">
                        <div className="bg-black border-[1px] border-yellow-300/50 hover:border-yellow-500 p-8 transition-colors">
                            <Phone size={32} className="text-yellow-500"/>
                            <h1 className="text-xl font-bold text-white mt-4 mb-4"> Phone </h1>
                            <h1 className="text-lg text-white/70"> +94 70 288 3737 </h1>
                        </div>
                        <div className="bg-black border-[1px] border-yellow-300/50 hover:border-yellow-500 p-8 transition-colors">
                            <Mail size={32} className="text-yellow-500"/>
                            <h1 className="text-xl font-bold text-white mt-4 mb-4"> Email </h1>
                            <h1 className="text-lg text-white/70"> royalmachinary95@gmail.com </h1>
                        </div>
                        <div className="bg-black border-[1px] border-yellow-300/50 hover:border-yellow-500 p-8 transition-colors">
                            <MapPin size={32} className="text-yellow-500"/>
                            <h1 className="text-xl font-bold text-white mt-4 mb-4"> Location </h1>
                            <h1 className="text-lg text-white/70"> Ampara </h1>
                        </div>
                    
                    </div>    

                    <div className="bg-black border-yellow-500/20 p-8">
                        <h3 className=" text-2xl font-bold text-white mb-6"> Quick Contact </h3>
                        <form onSubmit={sendMail} className="space-y-6">
                            {success && <p className="text-green-400 mb-4">{success}</p>}

                            <div>
                                <label className="text-white"> Name * </label>
                                <input type="text"name="name" placeholder="Your name" className="w-full py-2 px-2 mt-2 bg-black border border-yellow-300/40 text-white placeholder:text-white/40 placeholder:text-xs rounded-none"/> 
                            </div>
                            <div>
                                <label className="text-white"> Email * </label>
                                <input type="text" name="email" placeholder="your.email@example.com" className="w-full py-2 px-2 mt-2 bg-black border border-yellow-300/40 text-white placeholder:text-white/40 placeholder:text-xs rounded-none"/> 
                            </div>
                            <div>
                                <label className="text-white"> Phone * </label>
                                <input type="text" name="phone" placeholder="+94 00 000 0000" className="w-full py-2 px-2 mt-2 bg-black border border-yellow-300/40 text-white placeholder:text-white/40 placeholder:text-xs rounded-none"/> 
                            </div>
                            <div>
                                <label className="text-white"> Company * </label>
                                <input type="text" name="company" placeholder="Your company name (optional)" className="w-full py-2 px-2 mt-2 bg-black border border-yellow-300/40 text-white placeholder:text-white/40 placeholder:text-xs rounded-none"/> 
                            </div>
                            <div>
                                <label className="text-white"> Message * </label>
                                <textarea name="message" placeholder="Tall us about your machinary needs..." className="w-full py-2 px-2 mt-2 bg-black border border-yellow-300/40 text-white placeholder:text-white/40 placeholder:text-xs rounded-none"/> 
                            </div>

                            <button type="submit"
                                className="w-full bg-yellow-500 text-black rounded-none"
                            >
                                Send Message 
                            </button>
                        </form>
                    </div>
                </div>    
            </div>
        </div>
    )
}

export default Contact;