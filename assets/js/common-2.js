var windowHeight = $(window).height();
var windowWidth = $(window).width();
var body = $("body");
var owl;
var prodNservCarousel = $("#dd__prod-n-serv-carousel");

$(document).ready(function () {
  windowHeight = $(window).height();
  windowWidth = $(window).width();
  swupJS();
  if (windowWidth<=1180){
    menuClickClose();
  }
  paginationLinkScroll();
});

$(window).on("load", function () {
  windowWidth = $(window).width();
});

$(window).resize(function () {
  windowHeight = $(window).height();
  windowWidth = $(window).width();
});

$(document).scroll(function () {});

// Swup JS
function swupJS() {
  const options = {
    animateHistoryBrowsing: true,
    animationSelector: '[class*="transition-"]',
    containers: ["#swup"],
    cache: true,
    linkSelector:
      'a[href^="' +
      window.location.origin +
      '"]:not([data-no-swup]), a[href^="/"]:not([data-no-swup]), a[href^="#"]:not([data-no-swup])',
    skipPopStateHandling: function (event) {
      if (event.state && event.state.source == "swup") {
        return false;
      }
      return true;
    },
  };

  const swup = new Swup(options);

  function loadOwlHome() {
    jQuery("#dd__prod-n-serv-carousel").owlCarousel({
      center: true,
      items: 3,
      autoWidth: true,
      loop: true,
      nav: true,
      margin: 10,
      responsive: {
        600: {
          items: 3,
        },
      },
    });
  }

  setTimeout(() => {
    loadOwlHome();
  }, 300);

  swup.on("willReplaceContent", () => {
    jQuery("#dd__prod-n-serv-carousel")
      .owlCarousel("invalidate", "all")
      .owlCarousel("refresh");
    jQuery("#dd__prod-n-serv-carousel").owlCarousel("destroy");
  });

  // function to always call
  swup.on("contentReplaced", () => {
    if (jQuery("#dd__prod-n-serv-carousel").length > 0) {
      setTimeout(() => {
        loadOwlHome();
      }, 300);
    }
    paginationLinkScroll();
  });
}

// Close menu on menu click --- CORE FUNCTION
function menuClickClose() {
  $("#primary-menu a").click(function () {
    $("#site-navigation .menu-toggle").click();
  });
}

function paginationLinkScroll() {
  $(".scrollUp").click(function () {
    console.log('SCROLL UP!')
    $("html,body").animate({ scrollTop: 0 }, "slow");
  });
};
