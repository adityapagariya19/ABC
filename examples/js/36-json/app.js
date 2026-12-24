const text = "9007199254740993";
console.log(JSON.parse(text));
const id = JSON.parse(text,
  (key, value, context) => context.source
);

console.log(id);
document.querySelector("#result").textContent =
  id;
