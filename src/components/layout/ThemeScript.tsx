"use client";

/** Applies the saved theme before paint to avoid a flash of the wrong theme. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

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
