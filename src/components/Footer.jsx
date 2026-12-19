const Footer = () => {
  return (
    <footer className="mt-auto border-t border-base-content/10 bg-secondary px-4 py-4 text-center text-sm text-secondary-content">
      <span className="text-secondary-content/70">Made by </span>
      <a
        className="font-semibold text-accent transition-colors hover:underline"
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
