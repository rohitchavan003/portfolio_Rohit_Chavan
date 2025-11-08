import { Code, Github, Laptop, Linkedin, Mail } from "lucide-react";

export const Hero = () => {
  const socialLinks = [
    { icon: Mail, href: "mailto:rohitrchavan003@gmail.com", label: "Email" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/rohit-chavan-067694237/", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/rohitchavan003", label: "GitHub" },
    { icon: Code, href: "https://leetcode.com/u/rohitrchavan003/", label: "LeetCode" },
    { icon: Laptop, href: "https://www.hackerrank.com/profile/rohitrchavan003", label: "HackerRank" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-8 pt-20">
      <div className="text-center max-w-4xl animate-fade-in-up">
        <div className="w-56 h-56 mx-auto mb-8 rounded-full bg-gradient-to-br from-accent to-secondary p-2 animate-pulse-glow">
          <div className="w-full h-full rounded-full bg-card flex items-center justify-center text-8xl">
            👨‍💻
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold mb-4 gradient-text">
          Rohit Ravsaheb Chavan
        </h1>

        <p className="text-3xl md:text-4xl text-foreground mb-4">
          Software Developer
        </p>

        <div className="inline-flex items-center gap-3 px-6 py-3 mb-6 bg-card border border-border rounded-full">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#00ff6a]" />
          <span className="text-lg font-medium">Available for work!</span>
        </div>

        <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
          Passionate Innovator and Code Architect dedicated to building full-stack technical solutions that drive measurable impact across the entire development lifecycle.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 flex items-center justify-center rounded-2xl bg-foreground text-background hover:bg-accent hover:text-foreground transition-all hover:scale-110 shadow-lg"
              aria-label={link.label}
            >
              <link.icon className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
