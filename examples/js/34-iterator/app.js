const online = ["Asha", "Kabir"];
const gate = ["Mira", "Dev"];
const queue = Iterator.concat(online, gate);

const seats = queue.take(3).toArray();
console.log(seats);
document.querySelector("#result").textContent =
  seats.join(", ");
