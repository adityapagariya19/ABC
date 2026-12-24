$("#check").on("click", function () {
  const yes = $("#agree").is(":checked");
  const course = $("option:selected").text();
  $("#reply").text(course + (yes ? " confirmed" : " pending"));
  console.log($(":input").length, yes, course);
});
