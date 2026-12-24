const pick = s => document.querySelector(s)?.textContent;
console.log(pick("p:first-child"));
console.log(pick("p:first-of-type"));
console.log(pick("p:nth-of-type(2)"));
console.log(pick("p:last-child"));
console.log(pick(":where(h2, p)"));
