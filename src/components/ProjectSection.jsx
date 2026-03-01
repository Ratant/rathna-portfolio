import { ExternalLink } from "lucide-react";
import { ArrowRight } from "lucide-react";
const projects = [
    {
        id: 1,
        title: "CEDCOW",
        description: "A responsive landing page for a Development and Welfare Community.",
        image: "/projects/p1.png",
        tags: ["HTML", "CSS", "JavaScript","Wordpress","php","MySql"],
        demoUrl: "https://cedcow.com/",
    },
    {
        id: 2,
        title: "CENGAGE Automation Simulation",
        description: " interactive automotive simulations to teach vehicle maintenance and repair effectively, leveraging animations to enhance learner engagement and comprehension.",
        image: "/projects/p3.png",
        tags: ["HTML", "CSS", "JavaScript","Jquery","Canvas","SVG","Bootstrap","Js libraries"],
        demoUrl: "https://video.cengage.com/watch/XQBsCUenykiFVqBrjxp8ES",
    },
    {
        id: 3,
        title: "KEAYRoofing Services",
        description: "A responsive landing page for Roofing Services.",
        image: "/projects/p4.png",
        tags: ["HTML", "CSS", "JavaScript","Wordpress","php","MySql"],
        demoUrl: "https://keayroofingservices.co.uk/",
    },
    {
        id: 4,
        title: "Kengine - Knowledge Engine",
        description: "A comprehensive knowledge portal designed to enable students to engage in interactive learning, providing access to all study materials aligned with their prescribed syllabus.",
        image: "/projects/p5.png",
        tags: ["HTML", "CSS", "JavaScript","Bootstrap","php","MySql", "Codeigniter"],
        demoUrl: "https://konnect.kengine.xyz/",
    },
    {
        id: 5,
        title: "Nippo Batteries",
        description: "A responsive landing page of Nippo Batteries, a leading battery manufacturer, showcasing their products and services.",
        image: "/projects/p6.png",
        tags: ["HTML", "CSS", "JavaScript","Bootstrap","php","MySql"],
        demoUrl: "https://www.nippo.in/",
    },
];

export const ProjectSection = () => {
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4"> 
                    Featured <span className="text-primary">Projects</span>
                </h2>
                <p className="text-center text-muted-foreground/80 max-w-2xl mx-auto mb-10">
                    Here are some of the projects I've worked on, excluding certain websites and game-based e-learning projects. These showcase my skills in web development and design. Each project highlights my ability to create responsive, user-friendly, and visually appealing websites that meet client needs and industry standards.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {
                        projects.map((project, key) => (
                            <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                                <div className="h-48 overflow-hidden">
                                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                                <div className="p-6">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag, index) => (
                                            <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                
                                    <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                                    <div className="flex justify-between items-center">
                                        <div classNme="flex space-x-3">
                                            <a href={project.demoUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                                <ExternalLink size={20}/>
                                            </a>
                                        </div>
                                    </div>
                                </div>    
                            </div>
                            
                        ))
                    }
                </div>
                <div className="text-center mt-12">
                    <a className="cosmic-button w-fit flex items-center mx-auto gap-2" target="_blank" href="https://github.com/ratant">
                        Check my Github <ArrowRight size={16}/>
                    </a>
                </div>
            </div>
        </section>
    );
};