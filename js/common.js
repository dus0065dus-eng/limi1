//gnb
$(".gnb > li").mouseenter(function () {
    $("#header").addClass("active");
    $(this).find(".depth2").stop().fadeIn();
    $(".depth2_bg").stop().fadeIn();
});

$(".gnb > li").mouseleave(function () {
    $("#header").removeClass("active");
    $(this).find(".depth2").stop().fadeOut();
    $(".depth2_bg").stop().fadeOut();
});

$("#header .mgnb_wrap").hide();
$("#header .btn_ham").click(function () {
    $(".mgnb_wrap").fadeIn();
});
$("#header .mgnb_close").click(function () {
    $(".mgnb_wrap").fadeOut();
});







































