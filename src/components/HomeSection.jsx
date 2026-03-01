import { ArrowDown } from "lucide-react";
export const HomeSection= () => {

    return (
        <section id="home"
         className="relative min-h-screen flex flex-col items-center justify-center px-4">

        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                    <span className="opacity-0 animate-fade-in">Hi, I'm</span>
                    <span className="text-primary opacity-0 animate-fade-in-delay-1">Rathna</span>
                    <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">Anthony</span>
                </h1>
                <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                    I'm a passionate Web and Frontend Developer who enjoys building clean, user-friendly, and efficient web applications. I like turning complex ideas into simple, intuitive interfaces and continuously improving my skills with modern technologies. I'm a curious learner, a reliable team player, and someone who values clear communication and collaboration. Outside of work, I enjoy learning new technologies, solving problems, and staying up to date with the latest trends in web development.Welcome to my portfolio!  
                </p>
                <div className="pt-4 opacity-0 animate-fade-in-delay-4">
                    <a href="#projects" className="cosmic-button">
                        View My Work
                    </a>
                </div>
            </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
            <span className="text-sm text-foreground/60 mb-2">Scroll</span>
            <ArrowDown className="h-5 w-5 text-primary" />
        </div>
        </section>
    );
};