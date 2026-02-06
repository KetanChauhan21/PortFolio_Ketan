import React from "react";

const skills = [
  { name: "React", level: "Advanced", color: "text-sky-600" },
  { name: "Node.js", level: "Advanced", color: "text-green-600" },
  { name: "MongoDB", level: "Intermediate", color: "text-emerald-600" },
  { name: "Express", level: "Advanced", color: "text-gray-700" },
  { name: "AWS", level: "Intermediate", color: "text-orange-500" },
  { name: "Docker", level: "Intermediate", color: "text-blue-600" },
];

const Skills = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center">Skills</h2>

        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="
    p-6 rounded-2xl
    bg-gradient-to-br from-white to-gray-100
    border border-gray-200
    hover:from-gray-50 hover:to-gray-200
    hover:shadow-xl transition-all duration-300
  "
            >
              <h3 className={`text-xl font-semibold ${skill.color}`}>
                {skill.name}
              </h3>

              <span className="inline-block mt-3 px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-600">
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
