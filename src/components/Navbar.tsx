import { useState } from "react";
import { imageAssets } from "../imageAssets";
import { AssetImage } from "./AssetImage";

const links = [
  ["About", "#about"], ["Services", "#services"], ["Innovation", "#innovation"],
  ["Leadership", "#team"], ["Projects", "#projects"], ["Contact", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <nav aria-label="Main navigation" className="site-nav">
      <a href="#top" className="site-brand" onClick={() => setOpen(false)}>
        <AssetImage src={imageAssets.logo.url} alt="" className="site-brand-logo" />
        <span>DOTLINE <small>INTERNATIONAL CONTRACTORS</small></span>
      </a>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <div id="nav-links" className={`nav-links ${open ? "is-open" : ""}`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
    </nav>
  </header>;
}
