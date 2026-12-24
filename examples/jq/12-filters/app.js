const items = $("li");
items.first().css("color", "green");
items.eq(1).css("font-weight", "bold");
items.even().addClass("hit");
console.log(items.last().text());
console.log(items.odd().map((i, e) => e.textContent).get());
