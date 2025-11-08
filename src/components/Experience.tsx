export const Experience = () => {
  const experiences = [
    {
      title: "Vibrant Mind Technologies - Java Full Stack Developer",
      period: "Feb 2025 – Present",
      location: "Pune, Maharashtra",
      description:
        "Developing and maintaining full-stack web applications using Java, Spring Boot, and React to deliver efficient and user-friendly solutions.",
    },
    {
      title: "Edulyt Ltd. - Internship",
      period: "Jan 2024 – Aug 2024",
      location: "Pimpri, India",
      description:
        "Major: CompApplied data analytics techniques to extract insights, optimize processes, and support business decisions. Skilled in SQL for data visualization. Graduated with honours, with a focus on UI design and full-stack development.",
    },
    {
      title: "B.tech - Electronics and Telecommunication Enginnering",
      College: "JSPM Rajarshi Shahu College Of Engineering , Tathawade",
      period: " 2020 –  2024",
      location: "Pimpri, India",
      description:
      "Observed and analyzed data using applied analytics techniques to extract insights, optimize processes, and support business decisions. Skilled in SQL and data visualization. Graduated with honours, focusing on UI design and full-stack development.",
    },
    {
      title: "HSC - Science Stream",
      College: "Jaysingpur College, Jaysingpur",
      period: " 2019 –  2020",
      location: "Kolhapur, India",
      description:
      "Completed Higher Secondary Certificate with a focus on Science subjects, laying a strong foundation for advanced studies in engineering and technology.",
    },
    {
      title: "SSC - Secondary School Certificate",
      
      period: " 2017 –  2018",
      location: "Sangli, India",
      description:
      "Completed Secondary School Certificate, establishing a solid academic base and essential skills for future educational pursuits.",
    },


  ];

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-8 py-20">
      <div className="max-w-5xl w-full">
        <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Experience & Education</h2>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-accent to-secondary rounded-full shadow-[0_0_20px_rgba(102,126,234,0.5)]" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
              >
                <div className={`w-full md:w-[45%] glass-card p-8 ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">{exp.title}</h3>
                  <p className="text-foreground/80 italic mb-4 text-lg">
                    {exp.period} | {exp.location}
                  </p>
                  <p className="text-lg text-foreground/80 leading-relaxed">{exp.description}</p>
                </div>

                <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2 w-6 h-6 rounded-full bg-accent shadow-[0_0_20px_rgba(102,126,234,0.8)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
