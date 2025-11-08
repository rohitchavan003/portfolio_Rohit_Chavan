export const Skills = () => {
  const skills = [
    {
      icon: "🖥️",
      title: "Front-end Development",
      items: ["HTML ","CSS ", "JavaScript", "React.js"],
    },
    {
      icon: "⚙️",
      title: "Back-end Development",
      items: ["Java","Core Java","Spring","Spring Boot","OOP", "Data Struture & Algorithm", "Database-SQL"],
    },
    {
      icon: "🎨",
      title: "UI / UX Design",
      items: ["Figma ", "Prototyping & Wire-framing", "User-centred Design", "Design Systems"],
    },
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-8 py-20">
      <div className="max-w-7xl w-full">
        <h2 className="text-5xl font-bold text-center mb-16 gradient-text">My Skills</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="glass-card p-8 group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform">
                {skill.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">{skill.title}</h3>
              <ul className="space-y-4">
                {skill.items.map((item, i) => (
                  <li
                    key={i}
                    className="text-lg text-foreground/80 border-b border-border/30 pb-4 last:border-0 hover:pl-4 hover:text-accent transition-all cursor-default"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
