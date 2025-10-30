import { span, title } from "framer-motion/client";
import { ArrowRight, ExternalLink, Github, Tags } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Aura Cosmetics",
    description:
      "An e-commerce website for a cosmetics brand, featuring product listings, shopping cart, and secure checkout.",
    imageUrl: "/projects/aura-cosmetics.png",
    projectUrl: "https://aura-cosmetics.example.com",
    githubUrl: "https://github.com/vuonphamthai99/Aura-Store",
    tags: ["PHP", "Laravel", "MySQL"],
  },
  {
    id: 2,
    title: "Diya Restaurant",
    description:
      "A modern website for a restaurant, showcasing the menu, reservation system, and customer reviews.",
    imageUrl: "/projects/diya-restaurant.png",
    projectUrl: "https://diya-restaurant.example.com",
    githubUrl: "https://github.com/vuonphamthai99/Diya-Restaurant",
    tags: ["PHP", "Laravel", "MySQL"],
  },
  {
    id: 3,
    title: "Online Blog",
    description:
      "A blogging platform allowing users to create, edit, and share blog posts with a rich text editor and commenting system.",
    imageUrl: "/projects/online-blog.png",
    projectUrl: "https://online-blog.example.com",
    githubUrl: "https://github.com/vuonphamthai99/Blog",
    tags: ["Express.js", "MongoDB"],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of the projects I've worked on recently. Feel free to
          explore and check out the code on GitHub!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.description}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null; // prevent infinite loop if dummy.png also fails
                    target.src = "projects/dummy.png"; // path relative to this file
                  }}
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, key) => (
                    <span
                      key={key}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href="https://github.com/vuonphamthai99"
            target="_blank"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
