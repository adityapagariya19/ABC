for (const s of ["div p", "div > p", "h2 + p", "h2 ~ p"]) {
  console.log(s, $(s).length);
}
$("div > p").addClass("hit");
