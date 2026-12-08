import "./main.css";
import WebGL from "./webgl";

// The original site received this global from an external, domain-locked
// script (webgl-helper). We define it ourselves: width of the CRT text
// area in world units.
(window as any).screenWidth = 1.396;

WebGL();

const root = document.documentElement;

function onScroll() {
  if (window.scrollY > 10) root.dataset.scroll = "true";
  else root.dataset.scroll = "false";
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
