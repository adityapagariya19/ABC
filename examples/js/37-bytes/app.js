const tag = Uint8Array.fromHex("4a53");

console.log([...tag]);
console.log(tag.toBase64());
document.querySelector("#result").textContent =
  tag.toBase64();
