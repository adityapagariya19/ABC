$("#check").on("click", () => {
  const box = $("#agree");
  console.log(box.attr("checked"), box.prop("checked"));
  $("#reply").text($("#course").val());
});
