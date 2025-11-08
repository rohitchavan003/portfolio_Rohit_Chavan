import { useEffect, useRef } from "react";

export const AnimatedBackground = () => {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!particlesRef.current) return;

    const numParticles = 30;
    for (let i = 0; i < numParticles; i++) {
      const particle = document.createElement("div");
      particle.className = "absolute rounded-full bg-white/30";
      
      const size = Math.random() * 8 + 4;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animation = `float ${10 + Math.random() * 20}s infinite`;
      particle.style.animationDelay = `${Math.random() * 20}s`;
      
      particlesRef.current.appendChild(particle);
    }
  }, []);

  return (
    <>
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-background via-card to-background animate-gradient bg-[length:400%_400%]" 
           style={{ 
             animation: "gradientShift 15s ease infinite",
             backgroundImage: "linear-gradient(135deg, hsl(var(--background)), hsl(var(--card)), hsl(var(--background)), hsl(var(--card)))"
           }} 
      />
      <div ref={particlesRef} className="fixed inset-0 -z-10" />
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </>
  );
};
