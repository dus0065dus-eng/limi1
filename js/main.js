AOS.init({
    duration: 1000,
});

//banner_list
const banner_list = new Swiper(".banner_list", {
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    loop: true,
    speed: 1000,
});
$(".pause").click(function () {
    banner_list.autoplay.stop();
    $(".pause").hide();
    $(".play").show();
});
$(".play").click(function () {
    banner_list.autoplay.start();
    $(".play").hide();
    $(".pause").show();
});


//best_menu
const best_list = new Swiper(".best_list", {
    loop: true,
    centeredSlides: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    speed: 1000,
    pagination: {
        el: ".swiper-pagination",
        type: "progressbar",
    },
    breakpoints: {
        0: {
            slidesPerView: 2,
        },
        750: {
            slidesPerView: 3,
        },
        1200: {
            slidesPerView: 4,
        }
    },
});





/*new_menu*/
$(".new_menu .new_txt ul li").eq(0).addClass("active");
$(".new_menu .new_txt ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
    let num = $(this).index();
    $(".new_menu .new_img a").eq(num).fadeIn().siblings().hide();
});





























