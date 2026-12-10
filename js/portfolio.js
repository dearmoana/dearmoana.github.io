document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".nav-contents");
  const openMenu = document.querySelector(".nav-open-btn");
  const logo = document.querySelector(".idx .head-logo");
  const topLink = document.querySelector(".tothe-top");
  let topLinkVisible = false;
  let topLinkFade;

  openMenu?.addEventListener("click", (event) => {
    event.stopPropagation();
    nav?.classList.toggle("show");
  });
  document.addEventListener("click", () => nav?.classList.remove("show"));

  if (logo || topLink) {
    const updateScrollControls = () => {
      logo?.classList.toggle("logo-ctrl", window.scrollY >= 80);
      const visible = window.scrollY > 640;
      if (!topLink || visible === topLinkVisible) return;
      topLinkVisible = visible;
      const currentOpacity = getComputedStyle(topLink).display === "none"
        ? 0
        : Number(getComputedStyle(topLink).opacity);
      topLinkFade?.cancel();
      topLink.style.display = "block";
      topLinkFade = topLink.animate([{ opacity: currentOpacity }, { opacity: visible ? 1 : 0 }], 400);
      topLinkFade.onfinish = () => {
        if (!topLinkVisible) topLink.style.display = "none";
      };
    };

    updateScrollControls();
    window.addEventListener("scroll", updateScrollControls, { passive: true });
    topLink?.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});

window.addEventListener("load", async () => {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  const fade = [{ opacity: 1 }, { opacity: 0 }];
  const options = { duration: 600, fill: "forwards" };
  const loader = document.getElementById("loader");
  if (loader) await loader.animate(fade, options).finished;
  await preloader.animate(fade, options).finished;
  preloader.hidden = true;
});
