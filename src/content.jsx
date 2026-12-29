import { createRoot } from "react-dom/client";
import Fab from "./Fab";
import css from "./fab.css?inline";

const host = document.createElement("div");
document.documentElement.appendChild(host);

// Shadow DOM keeps the page's CSS and ours apart
const shadow = host.attachShadow({ mode: "open" });
const style = document.createElement("style");
style.textContent = css;
const mount = document.createElement("div");
shadow.append(style, mount);

createRoot(mount).render(<Fab />);
