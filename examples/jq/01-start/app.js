$("#show").on("click", function () {
  $("#details").toggle();
  console.log($("#details").is(":visible"));
});
