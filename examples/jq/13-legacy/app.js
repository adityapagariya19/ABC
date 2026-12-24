for (const s of ["li:first", "li:last", "li:eq(1)",
                 "li:even", "li:odd"]) {
  console.log(s, $(s).map((i, el) => el.textContent).get());
}
