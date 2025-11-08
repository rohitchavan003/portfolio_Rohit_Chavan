export const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-8 py-20">
      <div className="max-w-6xl w-full glass-card p-12">
        <h2 className="text-5xl font-bold text-center mb-12 gradient-text">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-xl leading-relaxed text-foreground/90">
              Hi! I'm Rohit Ravsaheb Chavan.I'm a passionate Full-stack Developer with a strong focus on Back-end Developer.
            </p>

            <p className="text-xl leading-relaxed text-foreground/90">
On the Back-End ,I specialize in building reliable and scalable backend systems using Java, Spring Boot, and Hibernate. I focus on developing clean RESTful APIs and efficient MySQL integrations to deliver secure, high-performance, and maintainable solutions.    
        </p>
             
            <p className="text-xl leading-relaxed text-foreground/90">
             I work with HTML, CSS, and JavaScript to build responsive, user-friendly interfaces that integrate smoothly with backend systems. I’m passionate about learning new technologies and continuously improving as a developer.
               </p>
                           <p className="text-xl leading-relaxed text-foreground/90">
Outside of coding,
I enjoy exploring creative tech ideas, playing cricket, and staying updated with the latest trends in software engineering.
           
            </p>
            
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full max-w-md aspect-square rounded-3xl bg-gradient-to-br from-accent to-secondary p-1 shadow-[0_25px_70px_rgba(102,126,234,0.4)]">
              <div className="w-full h-full rounded-3xl bg-card flex items-center justify-center text-9xl">
                🚀
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
