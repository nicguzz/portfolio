// Lives outside the "use client" ThemeToggle so the server layout can inline it.

/** Runs before first paint (inlined in <head>) so the saved theme never flashes. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light")t="dark";var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;}catch(e){}})();`;
