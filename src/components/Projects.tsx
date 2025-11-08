export const Projects = () => {
  const projects = [
    {
      icon: "🌐",
      title: "Get My Helper",
      tech: "HTML,Java",
      features: [
        "◦ To bridge this gap and create a seamless interaction between users and local helpers :",
        "Responsive & ◦ Connect users with locally skilled individuals a middleware website that leverages the power of AIML.:-friendly",
        
      ],
      github: "https://github.com/rohitchavan003/Get-My-Helper",
    },
    {
      icon: "📱",
      title: "Employee Management System",
      tech: "Java, JDBC, MySQL",
      features: [
        "User authentication & CRUD operations",
        "Real-time updates with WebSockets",
        "Styled with Material-UI",
      ],
      github: "https://github.com/rohitchavan003/Employee-Management-Using-JDBC.git",
    },
    {
      icon: "🛍️",
      title: "E-commerce Platform",
      tech: "Java ,Spring Boot, MySQL",
      features: [
        "Full shopping cart functionality",
        "Payment integration with Stripe",
        "Admin dashboard for product management",
      ],
      github: "https://github.com/rohitchavan003/E-commerce-website",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-6 py-16"
    >
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
          My Projects
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card overflow-hidden group flex flex-col"
            >
              <div className="h-40 bg-gradient-to-br from-accent to-secondary flex items-center justify-center text-6xl transform group-hover:scale-110 transition-transform">
                {project.icon}
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-1 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-accent font-medium mb-3 text-base">
                    {project.tech}
                  </p>
                  <ul className="space-y-2 mb-4">
                    {project.features.map((feature, i) => (
                      <li
                        key={i}
                        className="text-foreground/80 pl-5 relative text-sm leading-relaxed"
                      >
                        <span className="absolute left-0 text-accent text-lg">
                          →
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* GitHub Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-block bg-accent text-background font-semibold px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-sm text-center"
                >
                  🔗 View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
