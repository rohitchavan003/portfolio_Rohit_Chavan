import { Mail, Linkedin, Github } from "lucide-react";

export const Contact = () => {
  const contacts = [
    {
      icon: Mail,
      title: "E-Mail Me",
      content: "rohitrchavan003@gmail.com",
      href: "mailto:rohitrchavan003@gmail.com",
      subtitle: "I reply within 24 hours.",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      content: "linkedin.com/in/rohitchavan",
      href: "https://www.linkedin.com/in/rohit-chavan-067694237",
      subtitle: "Connect with me professionally.",
    },
    {
      icon: Github,
      title: "GitHub",
      content: "github.com/rohitchavan003",
      href: "https://github.com/rohitchavan003",
      subtitle: "Check my projects & code.",
    },
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-8 py-20">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Get in Touch</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {contacts.map((contact, index) => (
            <div key={index} className="glass-card p-10 text-center group">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all">
                <contact.icon className="w-10 h-10 text-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">{contact.title}</h3>
              <a
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-secondary transition-colors text-lg block mb-3"
              >
                {contact.content}
              </a>
              <p className="text-foreground/70 text-lg">{contact.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
