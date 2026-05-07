new WOW().init();

$("#iconomenu").click(function() {
    $("#conte_menu").slideToggle();
});

$(".rslides").responsiveSlides({
    auto: true,
    speed: 800,
    timeout: 4000,
    pager: false,
    nav: true,
    prevText: "<",
    nextText: ">"
});

Fancybox.bind("[data-fancybox]", {
    // Your custom options
});

$("#btn-up").click(function() {

    $("html, body").animate({
        scrollTop: 0
    }, 800);
});