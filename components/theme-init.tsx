// Pre-paint theme boot for theme-scoped landing pages.
//
// Renders an inline <script> that executes the moment the parser reaches it —
// BEFORE anything paints — so a stored (or system) light choice never flashes
// dark first. Priority: explicit stored choice → system preference → dark.
// document.currentScript.closest() targets the enclosing [data-theme-scope]
// element, so the same component works on any scoped page without IDs.
// Pages without a scope run this as a no-op.
export default function ThemeInit() {
  const code = `(function(){try{var s=document.currentScript.closest("[data-theme-scope]");if(!s)return;var t=null;try{t=localStorage.getItem("fusion-theme")}catch(e){}var light=t==="light"||(t!=="dark"&&window.matchMedia("(prefers-color-scheme: light)").matches);if(light)s.classList.add("theme-light");}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
