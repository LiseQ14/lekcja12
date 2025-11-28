$(document).ready(function () {

    $(".target").click(function () {
        $(this).parent().css("background", "#d0ffd0");
        $(this).parents().css("border", "2px solid red");
    });

    $("#box1").children().css("background", "#e6e6ff");

    $("#nestedList li").click(function () {
        $(this).addClass("active").siblings().removeClass("active");
        $(this).siblings().css("background", "#ffdddd");
    });

    $("div").find("span").css("color", "red");
    $("a").attr("target", "_blank");

    $("#showParentsBtn").click(function () {
        let list = $(".target").parents().map(function () {
            return this.tagName;
        }).get().join(" → ");
        $("#output").text(list);
    });

    $("#showChildrenBtn").click(function () {
        let list = $("#box1").children().map(function () {
            return this.tagName;
        }).get().join(", ");
        $("#output").text(list);
    });

});
