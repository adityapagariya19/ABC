const box = $("#box");
console.log(box.find("p").length);
console.log(box.children("p").length);
box.find("p").filter(":contains(CSE)").addClass("hit");
console.log($(".hit").closest("section").length);
