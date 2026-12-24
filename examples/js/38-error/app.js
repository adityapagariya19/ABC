const results = [Error.isError(new Error("Full")),
  Error.isError("Full")];
console.log(results[0]);
console.log(results[1]);
document.querySelector("#result").textContent =
  results.join(" then ");
