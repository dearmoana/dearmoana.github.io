{
  const script = document.currentScript;
  const menuType = script.dataset.menu;
  const maintenanceLabel = menuType === "outfit" ? "maintenance" : "Maintenance";
  const homeMenu = `
    <li class="current"><a href="#home" title="Home">Home</a></li>
    <li><a href="#portfolio" title="Portfolio">Portfolio</a></li>
    <li><a href="#whatido" title="Skills">What I Do</a></li>
    <li><a href="#about" title="About">About</a></li>
    <li><a href="#contact" title="Contact">Contact</a></li>
  `;
  const portfolioMenu = `
    <li class="current"><a href="uiux.html" title="Home">UI/UX Design</a></li>
    <li><a href="maintenance.html" title="Portfolio">${maintenanceLabel}</a></li>
    <li><a href="skills.html" title="Skills">Look at my skills</a></li>
    <li><a href="edit.html" title="About">EDIT</a></li>
    <li><a href="etc.html" title="Contact">ETC</a></li>
  `;
  const menu = menuType === "home" ? homeMenu : portfolioMenu;

  script.insertAdjacentHTML("beforebegin", `
    <header id="header">
      <h1 class="head-logo">
        <a href="index.html"><span>i am<br /> Eunsil</span></a>
      </h1>
      <section class="nav">
        <h2 class="hidden">Navigation</h2>
        <button type="button" class="nav-open-btn">
          <i class="xi-bars"></i>
        </button>
        <nav class="nav-contents">
          <h3 class="nav-ttl">
            <a href="index.html">i am<br /> eunsil</a>
          </h3>
          <button type="button" class="nav-close-btn">
            <i class="xi-close-thin"></i>
          </button>
          <ul class="nav-list">${menu}</ul>
        </nav>
      </section>
    </header>
  `);
}
