const online = ["Asha", "Kabir"];
const gate = ["Mira", "Dev"];
const queue = Iterator.concat(online, gate);

const seats = queue.drop(1).take(2).toArray();
console.log(seats);
document.querySelector("#result").textContent =
  seats.join(" + ");
