{
  const { page, shareSite } = document.currentScript.dataset;
  const shareOrigin = shareSite === "legacy"
    ? "http://iammoana.dothome.co.kr"
    : "https://dearmoana.github.io";
  const portfolioStyles = page === "home"
    ? ""
    : '<link rel="stylesheet" href="css/content.css" />';

  // This include runs during parsing so jQuery is ready for the existing page scripts.
  document.write(`
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no, viewport-fit=cover" />
    <meta name="title" content="Iam Eunsil" id="IamEunsil" />
    <meta name="description" content="Iam Eunsil" />
    <meta name="keywords" content="Iam Eunsil" />
    <meta property="og:site_name" content="IamEunsil" />
    <meta property="og:title" content="IamEunsil" />
    <meta property="og:url" content="${shareOrigin}" />
    <meta property="og:type" content="website" />
    <meta property="og:description" content="IamEunsil" />
    <meta property="og:image" content="${shareOrigin}/img/about_cover.webp" />
    <title>IamEunsil</title>

    <link rel="stylesheet" href="fonts/pretendard.css" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shrikhand&amp;display=swap" />
    <link rel="stylesheet" href="fonts/xeicon.min.css" />
    <link rel="stylesheet" href="lib/swiper/swiper-bundle.min.css" />
    <link rel="stylesheet" href="lib/lightgallery/lightgallery.css" />
    <link rel="stylesheet" href="css/common.css" />
    <link rel="stylesheet" href="css/style.css" />
    ${portfolioStyles}

    <script src="lib/jquery-3.5.1.min.js"></script>
    <script src="js/bundle.min.js"></script>
  `);
}
