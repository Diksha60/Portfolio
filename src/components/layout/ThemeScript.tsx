"use client";

/**
 * Applies the saved theme before paint, then keeps it in step with the OS setting
 * and with other open tabs. `data-theme` holds the preference ("light", "dark" or
 * "system"); the `dark` class holds the result. `lib/theme.ts` calls `__applyTheme`.
 */
const themeScript = `(function(){
var root=document.documentElement,mq=matchMedia("(prefers-color-scheme: dark)"),meta=document.createElement("meta");
meta.name="theme-color";document.head.prepend(meta);
function read(){try{return localStorage.getItem("theme")}catch(e){return null}}
function apply(p){
p=p==="light"||p==="dark"?p:"system";
var d=p==="dark"||(p==="system"&&mq.matches);
root.dataset.theme=p;root.classList.toggle("dark",d);meta.content=d?"#111214":"#f8f8f5";
}
window.__applyTheme=apply;apply(read());
mq.addEventListener("change",function(){if(root.dataset.theme==="system")apply("system")});
addEventListener("storage",function(e){if(e.key==="theme"||e.key===null)apply(read())});
})();`;

/**
 * The server HTML gets an executable script, so it runs before first paint.
 * On the client React sees a non-executable `text/plain` block instead: the
 * script already ran, and React 19 warns about rendering executable scripts.
 */
export function ThemeScript() {
  return (
    <script
      suppressHydrationWarning
      type={typeof window === "undefined" ? undefined : "text/plain"}
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}
