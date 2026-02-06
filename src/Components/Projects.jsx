import React from "react";

const projects = [
  {
    title: "Job Portal App",
    tech: "MERN + AWS",
  },
  {
    title: "Store Rating App",
    tech: "MERN Stack",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-3xl font-bold text-center">Projects</h2>

      <div className="mt-10 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border p-6 rounded hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-gray-500">{project.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
