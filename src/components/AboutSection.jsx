import { Code } from "lucide-react";
import { User } from "lucide-react";
import { Briefcase } from "lucide-react";
const cvurl = "/projects/MyCV.pdf";
export const AboutSection = () => {
    return (
    <section id="about" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                About <span className="text-primary">Me</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold">Passionate Web & Frontend Developer</h3>
                    <p className="text-foreground/80">
                        Results-driven Web and E-learning Developer with 8+ years of experience in full-stack development, educational technology, and CMS-based web applications. Proven expertise in building responsive websites, interactive simulations, and cross-platform solutions. Adept at leading teams, client communication, and software life cycle management.
                    </p>
                    <p className="text-foreground/80">
                        Mytechnical proficiency includes a broadrange of tools and technologies such as PHP, HTML5, CSS, JavaScript, jQuery, React, Bootstrap, CodeIgniter, MySQL, Ajax and CMS platformslike WordPress, Drupal and Joomla. I have also worked extensively with editors and design tools like VS Code, Sublime, AI Copilot, Figma and Dreamweaver to develop responsive, dynamic, and interactive web applications and automation simulations.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
                        <a href="#contact" className="cosmic-button">Get In Touch</a>
                        <a href={cvurl} target="_blank" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary transition-colors duration-300">Download CV</a>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Code className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg"> Web Development</h4>
                                <p className="text-foreground/80"> Creating responsive websites and web applications with modern technologies.</p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <User className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg"> UI/UX Design</h4>
                                <p className="text-foreground/80"> Designing intuitive user interfaces and seamless user experiences for web and mobile applications.</p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Briefcase className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg"> Team Handling</h4>
                                <p className="text-foreground/80"> Leading projects from conception to completion and managing teams effectively to deliver high-quality results.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};