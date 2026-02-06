import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="py-10 bg-black text-white text-center">
      <p>Email: ketan@example.com</p>
      <div className="mt-4 flex justify-center gap-6">
        <a href="#" className="hover:underline">
          GitHub
        </a>
        <a href="#" className="hover:underline">
          LinkedIn
        </a>
      </div>
    </footer>
  );
};

export default Footer;
