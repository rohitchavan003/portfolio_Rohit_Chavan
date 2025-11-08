import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

interface NavigationProps {
  activeSection: string;
}

export const Navigation = ({ activeSection }: NavigationProps) => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "home", path: "/" },
    { name: "about", path: "/about" },
    { name: "skills", path: "/skills" },
    { name: "experience", path: "/experience" },
    { name: "projects", path: "/projects" },
    { name: "contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <Link
          to="/"
          className="text-3xl font-bold gradient-text cursor-pointer hover:scale-105 transition-transform"
        >
          rohitchavan
        </Link>
        <ul className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`text-lg font-medium transition-all relative group ${
                  activeSection === item.name ? "text-accent" : "text-foreground hover:text-accent"
                }`}
              >
                {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-accent to-secondary transition-all ${
                    activeSection === item.name ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
