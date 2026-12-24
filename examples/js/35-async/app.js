(async () => {
  async function* scans() {
    yield "Asha";
    yield "Kabir";
  }
  const names = await Array.fromAsync(scans());
  console.log(names);
  document.querySelector("#result").textContent =
    names.join(", ");
})().catch(console.error);
