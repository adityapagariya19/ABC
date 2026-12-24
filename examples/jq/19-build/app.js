$(function () {
  $("#show").on("click", function () {
    $("#details").toggle();
    console.log("Visible", $("#details").is(":visible"));
  });
});
