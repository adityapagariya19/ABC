$("#add").on("click", function () {
  $("<li>").text("Mira").appendTo("#list");
});
$("#list").on("click", "li", function () {
  $(this).toggleClass("hit");
  console.log($(this).text());
});
