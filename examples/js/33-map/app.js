const events = new Map();
events.getOrInsert("Quiz", []).push("Asha");
events.getOrInsert("Quiz", []).push("Kabir");

console.log(events.get("Quiz"));
document.querySelector("#result").textContent =
  events.get("Quiz").join(", ");
