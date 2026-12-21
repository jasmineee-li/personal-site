import "./Footer.css";

const links = [
  { label: "substack", href: "https://jasminexli.substack.com" },
  { label: "linkedin", href: "https://www.linkedin.com/in/jasminexli/" },
  { label: "twitter", href: "https://x.com/jasminexli" },
  { label: "github", href: "https://github.com/jasmineee-li" },
  {
    label: "google scholar",
    href: "https://scholar.google.com/citations?user=LSidePQAAAAJ&hl=en",
  },
];

const Footer = () => {
  return (
    <footer className="site-footer">
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 ? <span className="site-footer-sep">/</span> : null}
          <a href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label}
          </a>
        </span>
      ))}
    </footer>
  );
};

export default Footer;
