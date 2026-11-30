import React from "react";

const Footer = () => {
  return (
    <footer className="w-full text-center  fixed bottom-0 text-sm bg-accent-content">
      Made By{" "}
      <a
        className="font-semibold text-white/85 transition-colors hover:text-white hover:underline"
        href="https://github.com/karan2399"
        target="_blank"
        rel="noreferrer"
        aria-label="Karan Patel on GitHub">
        Karan Patel
      </a>
    </footer>
  );
};

export default Footer;
