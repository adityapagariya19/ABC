$("#show").on("click", () => {
  const ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350;
  $("#details").stop(true, true).slideToggle(ms);
});
