import { useState } from "react";

export default function Fab() {
  const [open, setOpen] = useState(false);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const copyLink = () => navigator.clipboard?.writeText(location.href);

  return (
    <div className="wrap">
      {open && (
        <div className="menu">
          <button onClick={scrollTop}>Scroll to top</button>
          <button onClick={copyLink}>Copy page link</button>
        </div>
      )}
      <button
        className="fab"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "×" : "+"}
      </button>
    </div>
  );
}
