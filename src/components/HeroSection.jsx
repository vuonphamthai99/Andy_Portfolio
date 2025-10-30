import { ChevronDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md-text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delayed-1">
              {" "}
              Andy
            </span>
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delayed-2">
              {" "}
              Thai
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delayed-4">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat
            tempore numquam ratione molestias assumenda reiciendis cupiditate
            ullam odio, eaque voluptatem iure saepe perspiciatis eligendi?
            Laboriosam at dolores necessitatibus incidunt culpa.
          </p>

          <div>
            <a href="#project" className="cosmic-button">
              View My Work
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          {/* <span className="text-sm text-muted-foreground mb-2">Scroll</span> */}
          <ChevronDown className=" w-8 h-8 text-primary" />
        </div>
      </div>
    </section>
  );
};
