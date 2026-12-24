const host = document.querySelector("#badge");
const root = host.attachShadow({ mode: "open" });
root.innerHTML = '<strong id="team">Blue team</strong>';
console.log(document.querySelector("#team"));
console.log(root.querySelector("#team").textContent);
