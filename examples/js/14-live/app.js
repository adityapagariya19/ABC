const live = document.getElementsByClassName("player");
const fixed = document.querySelectorAll(".player");
console.log(live.length, fixed.length);
const row = document.createElement("li");
row.className = "player";
row.textContent = "Dev";
document.getElementById("list").append(row);
console.log(live.length, fixed.length);
row.classList.add("hit");

const register = setupQuiz();

document.getElementById("join").addEventListener("click", () => {
  const student = document.querySelector('#list [aria-pressed="true"]');
  const team = document.querySelector('input[name="team"]:checked');
  register(student, team?.value);
});

// Shared quiz controls. Change the example above to explore the lesson.
function setupQuiz() {
  const panel = document.getElementById("quiz");
  const roster = document.getElementById("list");
  const msg = document.getElementById("msg");
  if (!panel || !roster || !msg) return;

  const team = () => panel.querySelector('input[name="team"]:checked')?.value;
  const chosen = () => roster.querySelector('[aria-pressed="true"]');
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rows = () => Array.from(roster.children);

  function show(text, state) {
    msg.textContent = text;
    msg.dataset.state = state;
    if (motion) msg.animate(
      [{ transform: "translateY(4px)", opacity: .42 }, { transform: "none", opacity: 1 }],
      { duration: 190 }
    );
  }

  function select(row) {
    for (const el of rows()) el.setAttribute("aria-pressed", String(el === row));
    const n = rows().indexOf(row);
    show(row.textContent + " · " + (team() || "Choose a team") + "   —   Press Join", "pick");
    console.log("list.children[" + n + "] → " + row.textContent);
  }

  function buttonRow(el) {
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    if (!el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", "false");
    el.setAttribute("aria-label", el.textContent.trim());
    if (!el.matches(".player,.guest")) el.dataset.kind = "other";
  }
  rows().forEach(buttonRow);
  new MutationObserver(() => rows().forEach(buttonRow))
    .observe(roster, { childList: true, subtree: true });
  roster.addEventListener("click", e => {
    const row = e.target.closest("li");
    if (row) select(row);
  });
  roster.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.target.click();
    }
  });
  panel.addEventListener("change", e => {
    if (e.target.name !== "team") return;
    if (panel.querySelector("label.hit") && panel.querySelectorAll("label.hit").length === 1) {
      panel.querySelectorAll("label").forEach(l => l.classList.toggle("hit", l.contains(e.target)));
    }
    const row = chosen();
    show((row ? row.textContent : "Pick a student") + " · " + team() + (row ? "   —   Press Join" : ""), "pick");
    console.log("Team → " + team());
  });

  function finish(row, colour) {
    if (!row || !colour) {
      const tip = !row ? "Choose a student first. Try Kabir." : "Choose Blue or Red first.";
      show(tip, "warn");
      console.warn(tip);
      return;
    }
    const text = row.textContent + " joined " + colour;
    show(text, "joined");
    console.log(text);
    const play = document.createElement("button");
    play.textContent = "Play quiz";
    play.type = "button";
    play.onclick = () => round(row.textContent, colour, play);
    msg.append(play);
    celebrate();
  }

  // A short practice round for the selected student.
  function round(name, colour, play) {
    const [question, options, solution, reason] = ["Dev joins after querySelectorAll runs. How many players are in the saved list?", ["2", "3"], 0, "The saved NodeList has static membership. A fresh query would see all three."];
    const card = document.createElement("section");
    card.id = "round";
    const add = (tag, value) => {
      const el = document.createElement(tag);
      el.textContent = value;
      card.append(el);
      return el;
    };
    add("strong", name + "  /  Team " + colour + "  ·  One question");
    const title = add("h2", question);
    title.tabIndex = -1;
    const choices = options.map(text => add("button", text));
    const reply = add("p", "Choose an answer to score a point.");
    reply.setAttribute("aria-live", "polite");
    choices.forEach((button, i) => {
      button.onclick = () => {
        const correct = i === solution;
        button.className = correct ? "correct" : "wrong";
        reply.textContent = correct ? "Correct! " + name + " scored 1 point. " + reason : "Try again. " + reason;
        console.log(reply.textContent);
        if (correct) {
          choices.forEach(b => b.disabled = true);
          celebrate();
        }
      };
    });
    add("button", "Back to registration").onclick = () => {
      card.remove();
      panel.hidden = false;
      play.focus();
    };
    panel.hidden = true;
    document.body.append(card);
    title.focus({ preventScroll: true });
  }

  function celebrate() {
    if (!motion) return;
    for (let i = 0; i < 22; i++) {
      const flake = document.createElement("i");
      flake.style.cssText = "position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4";
      flake.style.background = ["#ffc51e", "#533be5", "#0dc79e", "#fb6883"][i % 4];
      document.body.append(flake);
      const x = Math.random() * 310 - 210;
      const y = Math.random() * 140 + 50;
      flake.animate([
        { transform: "scale(.2)" },
        { transform: "translate(" + x + "px,-" + y + "px) rotate(220deg)", offset: .5 },
        { transform: "translate(" + x * 1.3 + "px,40px) rotate(540deg)", opacity: 0 }
      ], { duration: 690 + Math.random() * 310, easing: "ease-out" }).onfinish = () => flake.remove();
    }
  }
  return finish;
}
