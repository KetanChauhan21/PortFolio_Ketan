import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          Ketan Chauhan
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600">
          Full Stack MERN Developer building scalable, modern web applications
        </p>

        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-black rounded-full hover:bg-black hover:text-white transition"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
