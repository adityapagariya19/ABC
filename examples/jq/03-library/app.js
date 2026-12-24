const wrapped = $("p");
const plain = document.querySelector("p");
console.log($.fn.jquery);
console.log(wrapped[0] === plain);
wrapped.text("Alex · CSE");
