import { Mail } from "lucide-react";
import { Phone } from "lucide-react";
import { MapPin, Send } from "lucide-react";
import { Linkedin } from "lucide-react";
import { Twitter } from "lucide-react";
import { cn } from "@/lib/utils";
export const ContactSection = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
    }
    return (
        <section id="contact"className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center"> 
                    Get In <span className="text-primary">Touch</span>
                </h2>

                <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Have a project in mind or just want to say hi? Feel free to reach out! I'm always open to new opportunities and collaborations.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold mb-6"> Contact Information</h3>
                        <div className="space-y-6 justify-center">
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Mail className="w-6 h-6 text-primary"/>
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <a href="mailto:rathna.anthony@outlook.com" className="tect-muted-foreground hover:text-primary transition-colors duration-300">
                                        rathna.anthony@outlook.com
                                    </a>
                                </div>
                            </div> 
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Phone className="w-6 h-6 text-primary"/>
                                </div>
                                <div>
                                    <h4 className="font-medium">Phone</h4>
                                    <a href="tel:+4917671077617" className="tect-muted-foreground hover:text-primary transition-colors duration-300">
                                        +49 176 71077617 
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <MapPin className="w-6 h-6 text-primary"/>
                                </div>
                                <div>
                                    <h4 className="font-medium">Location</h4>
                                    <a className="tect-muted-foreground hover:text-primary transition-colors duration-300">
                                        Geislingen, Baden-Württemberg, Germany 
                                    </a>
                                </div>
                            </div>   
                        </div>
                        <div className="pt-8">
                            <h4 className="font-medium mb-4">Connect With Me</h4>
                            <div className="flex space-x-4 justify-center">
                                <a href="https://www.linkedin.com/in/rathna-a-78444482" target="_blank">
                                    <Linkedin/>
                                </a>
                                <a href="https://x.com/AnthonyRathna73" target="_blank">
                                    <Twitter/>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="bg-card p-8 rounded-lg shadow-xs">
                        <h3 className="text-2xl font-semibold mb-6 text-center">
                            Send a Message
                        </h3>
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                                <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="Your Name...."/>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                                <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" placeholder="example@example.com"/>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message</label>
                                <textarea id="message" name="message" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none" placeholder="Hello, I'd like to talk about...." rows="4"/>
                            </div>
                            <button type="submit" className={cn(
                                "cosmic-button w-full flex items-center justify-center gap-2",
                                )}> Send Message
                                <Send size={16}/>
                            </button>
                        </form>
                    </div> -->
                </div>
            </div>
        </section>
    );
}