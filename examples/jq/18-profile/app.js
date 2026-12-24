$(".profile h2").css("color", "#2151cd");
$("#show").on("click", function () {
  $("#details").toggle();
  console.log($("#details").is(":visible"));
});
