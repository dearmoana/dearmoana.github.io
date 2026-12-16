{
  const { page, shareSite } = document.currentScript.dataset;
  const shareOrigin = shareSite === "legacy"
    ? "http://iammoana.dothome.co.kr"
    : "https://dearmoana.github.io";
  const portfolioStyles = page === "home"
    ? ""
    : '<link rel="stylesheet" href="css/content.css" />';
  const hasGallery = document.currentScript.hasAttribute("data-gallery");
  const galleryStyles = hasGallery
    ? '<link rel="stylesheet" href="css/lightbox.css" />'
    : "";

  // The shared head is inserted while the document is being parsed.
  document.write(`
    <link rel="stylesheet" href="fonts/pretendard.css" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shrikhand&amp;display=swap" />
    <link rel="stylesheet" href="fonts/xeicon.min.css" />
    <link rel="stylesheet" href="lib/swiper/swiper-bundle.min.css" />
    ${galleryStyles}
    <link rel="stylesheet" href="css/common.css" />
    <link rel="stylesheet" href="css/style.css" />
    ${portfolioStyles}

    <script src="js/portfolio.js"></script>
  `);
}
