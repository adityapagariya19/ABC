# ScriptLab student practicals

Open **index.html** and find the lesson by its title. Edit the JavaScript tab and press Run. Use the matching HTML and CSS tabs for the page. When you change an example, save your edits first. Run reloads the preview, keeping matching student and team choices. Reset restores the starter page. For the signup examples the complete shared control code is included in app.js.

Each local folder below contains the page, stylesheet and script for one lab. The in-app Console shows the logged result. For an individual standalone page, use the browser developer console.

The example uses top-level await in a browser module where needed. Some older browsers need the alternative example shown inside ScriptLab.

## JavaScript, DOM and ES2026

### Lab 01 · The College Quiz · Slide 01

Choose a student and a team. Join the team, then play a one-question quiz. The page keeps the result locally for this round.

[Open the practice folder](examples/js/01-start/)

~~~js
const register = setupQuiz();

document.getElementById("join").addEventListener("click", () => {
  const student = document.querySelector('#list [aria-pressed="true"]');
  const team = document.querySelector('input[name="team"]:checked');
  register(student, team?.value);
});
~~~

**Expected result**

~~~text
Choose Kabir, then Red and Join. You should see Kabir joined Red. Play quiz opens one practice question.
~~~

HTML creates the registration form. CSS draws the student cards. JavaScript remembers your selection, reads the checked radio and shows the result. This is a practice round. It sends no information to a server.

**Try it**  Sign up Mira for Blue. Check the new message, then press Play quiz.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction)

### Lab 02 · What is JavaScript? · Slide 02

JavaScript is a programming language. In a browser it can store data, respond to events and change the page through browser APIs.

[Open the practice folder](examples/js/02-basics/)

~~~js
const team = "Blue";
let score = 2;
score += 1;

function report(name, points) {
  return name + " has " + points + " points";
}
const result = report(team, score);
document.querySelector("#msg").textContent = result;
console.log(result);
~~~

**Expected result**

~~~text
Blue has 3 points
~~~

A function turns the two inputs into a string. const protects a binding from reassignment. let allows the score to change.

**Try it**  Change score to 9. How many points appear?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)

### Lab 03 · The DOM tree · Slide 03

The browser turns HTML into a tree of objects called the DOM. Pick Kabir on either side. Watch the path from the quiz to the list and its second child.

[Open the practice folder](examples/js/03-tree/)

~~~js
const list = document.getElementById("list");

// Click a student to inspect the selected child.
list.addEventListener("click", event => {
  const row = event.target.closest("li");
  if (!row) return;
  const index = [...list.children].indexOf(row);
  console.log("list.children[" + index + "] → " + row.textContent);
});
~~~

**Expected result**

~~~text
Kabir is the second child. The console shows list.children[1] → Kabir. Choose Red and press Join to see Kabir joined Red.
~~~

The list is the parent of three li elements. children counts only element nodes. Asha is at index 0, Kabir at 1 and Mira at 2. Click a different name and watch the index change. The drawing focuses on the list branch.

**Try it**  Pick Mira from the tree, then switch to Blue and click Join. Try the one-question quiz.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Element/children)

### Lab 04 · Core, HTML and XML DOM · Slide 04

Core DOM interfaces describe nodes in any document. HTML adds controls and page-specific APIs. XML preserves case and supports namespaces.

[Open the practice folder](examples/js/04-nodes/)

~~~js
const title = document.getElementById("title");
console.log(title.nodeName, title.firstChild.nodeType);
const xml = new DOMParser().parseFromString(
  "<quiz><Team>Blue</Team></quiz>", "application/xml"
);
console.log(xml.querySelector("Team").textContent);
console.log(xml.querySelector("team"));
title.classList.add("hit");
~~~

**Expected result**

~~~text
H1 3
Blue
null
~~~

A text node has nodeType 3. Core, HTML and XML describe interfaces and document formats. They do not mean that one page has three separate DOM trees.

**Try it**  Change Team to team in both XML tags. Change the first query to team as well.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString)

### Lab 05 · Light DOM and Shadow DOM · Slide 05

The light DOM is the regular document tree. An element can host a separate shadow tree. Document selectors do not cross that boundary.

[Open the practice folder](examples/js/05-shadow/)

~~~js
const host = document.querySelector("#badge");
const root = host.attachShadow({ mode: "open" });
root.innerHTML = '<strong id="team">Blue team</strong>';
console.log(document.querySelector("#team"));
console.log(root.querySelector("#team").textContent);
~~~

**Expected result**

~~~text
null
Blue team
~~~

A closed root hides the shadowRoot accessor, although code holding the returned root can still use it. Shadow trees encapsulate a component. They are not a security boundary.

**Try it**  Change the shadow label to Red team. Add a strong rule in CSS. Which label changes colour?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

### Lab 06 · What is a virtual DOM? · Slide 05

Some UI libraries store a lightweight description of the interface in memory. Comparing two descriptions helps decide which real nodes need an update.

[Open the practice folder](examples/js/06-virtual/)

~~~js
const before = { text: "Waiting" };
const after = { text: "Joined Red" };
const msg = document.querySelector("#msg");
if (before.text !== after.text) {
  msg.textContent = after.text;
  console.log("One message updated");
}
console.log(msg.textContent);
~~~

**Expected result**

~~~text
One message updated
Joined Red
~~~

This tiny comparison models the idea. A virtual DOM is a library technique, not a browser root or an API like attachShadow.

**Try it**  Set after.text to Waiting. Only the final log runs.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)

### Lab 07 · getElementById · Slide 06

getElementById takes a plain ID. It returns one element or null. textContent reads or changes the text inside it.

[Open the practice folder](examples/js/07-id/)

~~~js
const title = document.getElementById("title");
console.log(title.textContent);
title.textContent = "Quiz is open";
console.log(title.textContent);
title.classList.add("hit");
~~~

**Expected result**

~~~text
College Quiz
Quiz is open
~~~

This method takes a literal ID. Passing "#title" would look for an ID that includes the hash. Missing IDs return null. The gold marker shows a code match. A purple check means you selected a student.

**Try it**  Replace the new heading with your college name.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById)

### Lab 08 · getElementsByClassName · Slide 07

getElementsByClassName returns a live HTMLCollection. Use the class name without a dot. Index 0 means the first match.

[Open the practice folder](examples/js/08-class/)

~~~js
const players =
  document.getElementsByClassName("player");
console.log(players.length);
console.log(players[0].textContent);
console.log(players[1].textContent);
for (const p of players) p.classList.add("hit");
~~~

**Expected result**

~~~text
2
Asha
Kabir
~~~

Asha and Kabir share a class. A live HTMLCollection updates when matching elements enter or leave the tree.

**Try it**  Change "player" to "guest". Remove the line that reads players[1], then press Run. Why is there only one result?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByClassName)

### Lab 09 · getElementsByTagName · Slide 07

getElementsByTagName finds all elements with a given tag name. A guest is also an li, so this live collection includes Mira.

[Open the practice folder](examples/js/09-tag/)

~~~js
const items = document.getElementsByTagName("li");
console.log(items.length);
for (const item of items) {
  console.log(item.textContent);
}
for (const item of items) item.classList.add("hit");
~~~

**Expected result**

~~~text
3
Asha
Kabir
Mira
~~~

A tag describes the kind of element. A class describes a group you assign. Mira has a different class but the same tag.

**Try it**  Use "button" as the tag. What text does the loop print?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByTagName)

### Lab 10 · getElementsByName · Slide 07

getElementsByName returns a live NodeList of elements with the given name attribute. Both radio buttons use the name team.

[Open the practice folder](examples/js/10-name/)

~~~js
const teams = document.getElementsByName("team");
console.log(teams.length);
for (const team of teams) {
  console.log(team.value);
}
teams.forEach(t => t.parentElement.classList.add("hit"));
~~~

**Expected result**

~~~text
2
Blue
Red
~~~

The result is a live NodeList. Both buttons share a name, even though only one can be checked.

**Try it**  Change only the JavaScript lookup from "team" to "house". How many radio buttons match now?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByName)

### Lab 11 · getElementsByTagNameNS · Slide 07

getElementsByTagNameNS takes a namespace URI and a local tag name. It returns a live HTMLCollection. This is useful for XML and SVG.

[Open the practice folder](examples/js/11-namespace/)

~~~js
const ns = document.documentElement.namespaceURI;
const items = document.getElementsByTagNameNS(ns, "li");
console.log(items.length);
console.log(items[2].textContent);
items[2].classList.add("hit");
~~~

**Expected result**

~~~text
3
Mira
~~~

The namespace plus local name is more precise when different vocabularies use the same tag name.

**Try it**  Use "button" instead of "li". Change both indexes from 2 to 0 to find the Join button.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByTagNameNS)

### Lab 12 · querySelector · Slide 08

querySelector takes a CSS selector. It returns the first match in document order, or null when nothing matches.

[Open the practice folder](examples/js/12-first/)

~~~js
const first = document.querySelector(".player");
console.log(first.textContent);
console.log(document.querySelector(".absent"));
first.classList.add("hit");
~~~

**Expected result**

~~~text
Asha
null
~~~

The first match in document order wins. A valid rule that finds nothing returns null. A syntactically invalid selector throws a SyntaxError.

**Try it**  Change ".player" to ".guest". Mira is the first guest.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)

### Lab 13 · querySelectorAll · Slide 08

querySelectorAll returns a static NodeList. Use length to count matches and forEach to visit each one.

[Open the practice folder](examples/js/13-all/)

~~~js
const all = document.querySelectorAll(".player");
console.log(all.length);
all.forEach(p => console.log(p.textContent));
console.log(document.querySelectorAll(".absent").length);
all.forEach(p => p.classList.add("hit"));
~~~

**Expected result**

~~~text
2
Asha
Kabir
0
~~~

This NodeList is static. The collection keeps its original membership, although the nodes in it can still change.

**Try it**  Use "li" to include the guest. Predict the new length.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll)

### Lab 14 · Live vs static lists · Slide 08

A live collection updates its membership after a change. A static NodeList keeps its original members until you run the query again.

[Open the practice folder](examples/js/14-live/)

~~~js
const live = document.getElementsByClassName("player");
const fixed = document.querySelectorAll(".player");
console.log(live.length, fixed.length);
const row = document.createElement("li");
row.className = "player";
row.textContent = "Dev";
document.getElementById("list").append(row);
console.log(live.length, fixed.length);
row.classList.add("hit");
~~~

**Expected result**

~~~text
2 2
3 2
~~~

Dev joins after the two lookups. The live class collection grows from 2 to 3. The static NodeList remains at 2. The gold line marks the newly inserted player.

**Try it**  Add console.log(document.querySelectorAll(".player").length); to see the new count.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/NodeList)

### Lab 15 · Missing matches and errors · Slide 08

A valid selector can match nothing. Check the returned value before reading a property. A malformed CSS selector throws a SyntaxError.

[Open the practice folder](examples/js/15-missing/)

~~~js
const player = document.querySelector(".absent");
console.log(player === null);
console.log(document.querySelectorAll(".absent").length);
console.log(document.getElementById("#title"));
console.log(document.querySelector("#title").textContent);
~~~

**Expected result**

~~~text
true
0
null
College Quiz
~~~

Try an unmatched bracket in querySelector("[") to see a syntax error. Use ?.textContent or an if guard before reading a missing node.

**Try it**  Change "#title" to "title" only inside getElementById. The plain ID finds the heading.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)

### Lab 16 · Basic CSS selectors · Slide 09

A hash selects an ID. A dot selects a class. A tag needs no prefix. A star matches any element within the chosen scope.

[Open the practice folder](examples/js/16-basic/)

~~~js
const page = document.querySelector("#quiz");
for (const s of ["#title", ".player", "li", "#list > *"]) {
  console.log(s, page.querySelectorAll(s).length);
}
~~~

**Expected result**

~~~text
#title 1
.player 2
li 3
#list > * 3
~~~

A compound selector such as li.player requires both conditions on the same element. A space between li and .player would search inside the li.

**Try it**  Try "li.guest". It must match the tag and the class together.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators)

### Lab 17 · Grouping and compound rules · Slide 09

A comma combines the results of separate selectors. A matching element appears only once, even if it satisfies both selectors.

[Open the practice folder](examples/js/17-groups/)

~~~js
const rows =
  document.querySelectorAll(".player, .guest");
console.log(rows.length);
rows.forEach(row => console.log(row.textContent));
rows.forEach(row => row.classList.add("hit"));
~~~

**Expected result**

~~~text
3
Asha
Kabir
Mira
~~~

Each element appears at most once. A grouped CSS query returns nodes in document order, regardless of the order of the rules.

**Try it**  Try "li, .player". There are still only three distinct list items.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll)

### Lab 18 · Attribute operators · Slide 10

Brackets select elements by attribute. The operators ^=, $= and *= check the beginning, ending and any part of a value.

[Open the practice folder](examples/js/18-attributes/)

~~~js
const tests = ['input[name="team"]', 'input[value^="B"]',
  'input[value$="d"]', 'input[value*="lu"]'];
for (const sel of tests) {
  console.log(document.querySelectorAll(sel).length);
}
~~~

**Expected result**

~~~text
2
1
1
1
~~~

An attribute selector checks markup. For the current checked state use :checked. A typed input’s current value can also differ from its initial value attribute.

**Try it**  Change B to R and use querySelector to read the matching value.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Attribute_selectors)

### Lab 19 · Words and language tags · Slide 10

The ~= operator matches a complete space-separated word. The |= operator matches an exact value or a prefix followed by a hyphen.

[Open the practice folder](examples/js/19-words/)

~~~js
const q = s => document.querySelectorAll(s).length;
console.log(q('[class~="player"]'));
console.log(q('[lang|="en"]'));
console.log(q('[class*="play"]'));
console.log(q('[class~="play"]'));
~~~

**Expected result**

~~~text
2
1
2
0
~~~

The substring play occurs inside player, but it is not a complete class word. The language test accepts en and en-IN.

**Try it**  Change en-IN to english. Why does the second count become zero?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Attribute_selectors)

### Lab 20 · Descendant vs child · Slide 11

A space can reach any descendant. The > symbol requires a direct child. The li elements sit inside the ul.

[Open the practice folder](examples/js/20-child/)

~~~js
for (const s of ["#quiz li", "#quiz > li", "#list > li"]) {
  console.log(s, document.querySelectorAll(s).length);
}
~~~

**Expected result**

~~~text
#quiz li 3
#quiz > li 0
#list > li 3
~~~

There is a ul between main and each li. That extra level is why #quiz > li misses all three students.

**Try it**  Try "#quiz > ul". The list itself is a direct child of main.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators)

### Lab 21 · Adjacent and later siblings · Slide 11

The + combinator selects the next element sibling. The ~ combinator selects all later siblings that match.

[Open the practice folder](examples/js/21-siblings/)

~~~js
const next = document.querySelector("li + li");
console.log(next.textContent);
const later = document.querySelectorAll("li ~ li");
later.forEach(item => console.log(item.textContent));
next.classList.add("hit");
~~~

**Expected result**

~~~text
Kabir
Kabir
Mira
~~~

The first li + li is Kabir. li ~ li includes Kabir and Mira. Both operators move forward.

**Try it**  Try ".player + .guest". Which player comes just before Mira?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators)

### Lab 22 · matches and closest · Slide 11

matches checks the current element and returns a Boolean. closest checks that element first and then moves up to the nearest matching ancestor.

[Open the practice folder](examples/js/22-closest/)

~~~js
const person = document.querySelector("li");
console.log(person.matches(".player"));
console.log(person.closest("ul").id);
console.log(person.closest("form"));
person.closest("ul").classList.add("hit");
~~~

**Expected result**

~~~text
true
list
null
~~~

matches returns a boolean. closest returns the nearest matching element or null. It is useful when a click originates inside a nested button.

**Try it**  Replace "ul" with "main". The nearest main has the ID quiz.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Element/closest)

### Lab 23 · Scope a search · Slide 11

Calling querySelectorAll on an element limits the results to its descendants. :scope refers to that starting element.

[Open the practice folder](examples/js/23-scope/)

~~~js
const root = document.getElementById("list");
const hits = root.querySelectorAll(":scope > .player");
console.log(hits.length);
console.log(root.querySelector(".guest").textContent);
hits.forEach(p => p.classList.add("hit"));
~~~

**Expected result**

~~~text
2
Mira
~~~

An element can run its own selector queries. Limit a query to one component to avoid changing elements in another.

**Try it**  Use ":scope > li" to count all direct list items.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:scope)

### Lab 24 · Position and logic · Slide 12

Pseudo-classes test a condition. Here we find the second student, exclude players and check for a guest.

[Open the practice folder](examples/js/24-logic/)

~~~js
const find = s => document.querySelector(s);
console.log(find("li:nth-child(2)").textContent);
console.log(find("li:not(.player)").textContent);
console.log(find("li:is(.guest, .player)").textContent);
console.log(find("ul:has(.guest)").id);
~~~

**Expected result**

~~~text
Kabir
Mira
Asha
list
~~~

In a selector, :where() matches like :is() but contributes zero CSS specificity. Positions count element siblings, ignoring text nodes.

**Try it**  Try "li:last-child" for Mira or "li:first-child" for Asha.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has)

### Lab 25 · Child vs type position · Slide 12

Child rules count all element siblings. Type rules count only siblings with the same tag.

[Open the practice folder](examples/js/25-position/)

~~~js
const pick = s => document.querySelector(s)?.textContent;
console.log(pick("p:first-child"));
console.log(pick("p:first-of-type"));
console.log(pick("p:nth-of-type(2)"));
console.log(pick("p:last-child"));
console.log(pick(":where(h2, p)"));
~~~

**Expected result**

~~~text
undefined
Asha
Kabir
Mira
College Quiz
~~~

The heading is the first child. Asha is the first paragraph and the second element child. Optional chaining prevents a failed match from throwing.

**Try it**  Try p:nth-last-child(2) for Kabir or p:only-of-type for no match.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)

### Lab 26 · Form states · Slide 13

The :checked pseudo-class matches the current selection. A radio group shares a name but its options have different values.

[Open the practice folder](examples/js/26-checked/)

~~~js
const chosen = document.querySelector(
  'input[name="team"]:checked'
);
console.log(chosen.value);
chosen.parentElement.classList.add("hit");
~~~

**Expected result**

~~~text
Blue
~~~

Use :enabled, :disabled, :required, :optional, :valid and :invalid to query controls by state. For an option use option:checked in native CSS.

**Try it**  Select Red and press Run. Read the selected team in the console. Use Reset to go back to Blue.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:checked)

### Lab 27 · Named form controls · Slide 13

The name attribute groups form controls. The form.elements collection finds controls on that form, and namedItem resolves the group by name.

[Open the practice folder](examples/js/27-form/)

~~~js
const form = document.createElement("form");
form.append(...document.querySelectorAll("label"));
document.getElementById("quiz").append(form);
const group = form.elements.namedItem("team");
console.log(group.length);
console.log(group.value);
~~~

**Expected result**

~~~text
2
Blue
~~~

With multiple matches, namedItem returns a RadioNodeList. One match returns the individual control. A missing name returns null.

**Try it**  Pick Red, then press Run to read the new value from the radio group.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormControlsCollection/namedItem)

### Lab 28 · The Join event · Slide 14

The Join button reads two values at click time. Pick a student, select a team and watch the confirmation change.

[Open the practice folder](examples/js/28-join/)

~~~js
const register = setupQuiz();

document.getElementById("join").addEventListener("click", () => {
  const student = document.querySelector('#list [aria-pressed="true"]');
  const team = document.querySelector('input[name="team"]:checked');
  register(student, team?.value);
});
~~~

**Expected result**

~~~text
Choose Kabir and click Join to see Kabir joined Blue. Select Red and press Join again.
~~~

The slide shows a simple team message. This version also reads the pressed student card. The register function checks both values, changes the message and offers a practice question.

**Try it**  Press Join with no student selected. The form tells you which choice is missing.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)

### Lab 29 · Change a CSS class · Slide 14

classList.add applies the ready class from the page style. The text turns green and bold. contains checks membership.

[Open the practice folder](examples/js/29-style/)

~~~js
const msg = document.querySelector("#msg");
msg.textContent = "Ready";
msg.classList.add("ready");
console.log(msg.classList.contains("ready"));
console.log(msg.textContent);
~~~

**Expected result**

~~~text
true
Ready
~~~

The ready class changes the paragraph to green. Picking a name replaces that message with a new registration.

**Try it**  Add msg.classList.remove("ready"); before the first log. The result changes to false.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)

### Lab 30 · Add and remove nodes · Slide 14

createElement makes a new element. append places it inside the list. remove takes the element out of the page.

[Open the practice folder](examples/js/30-create/)

~~~js
const list = document.getElementById("list");
const row = document.createElement("li");
row.textContent = "Dev";
list.append(row);
console.log(list.children.length);
row.remove();
console.log(list.children.length);
~~~

**Expected result**

~~~text
4
3
~~~

The preview ends where it started. The console shows both intermediate counts. Remove the last operation to keep the guest.

**Try it**  Remove the row.remove() line. Dev stays on the page.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement)

### Lab 31 · Predict the results · Slide 14

A class groups players. A tag and a position identify a specific row. The checked radio button tells us which team the student chose.

[Open the practice folder](examples/js/31-test/)

~~~js
const answer = document.querySelectorAll(".player");
console.log(answer.length);
console.log(document.querySelector("li:nth-child(2)").textContent);
console.log(document.querySelector("input:checked").value);
~~~

**Expected result**

~~~text
2
Kabir
Blue
~~~

Ask a partner to predict all three results. Then change the class of the guest to player and run again.

**Try it**  Try li:last-child instead of li:nth-child(2). Which name appears?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-child)

### Lab 32 · Modern JavaScript · Slide 15

ES2026 is the 17th edition of the JavaScript language standard. First, use four earlier features that appear throughout the examples.

[Open the practice folder](examples/js/32-modern/)

~~~js
const players = [{ name: "Asha" }, {}];
const names = players.map(p => p?.name ?? "Guest");
const list = [...names, "Kabir"];
document.querySelector("#msg").textContent = list.join(", ");
console.log(list);
~~~

**Expected result**

~~~text
["Asha","Guest","Kabir"]
~~~

These are earlier language features. The next seven topics focus on ES2026. Each new method has a browser support check and a separate classroom example for older browsers.

**Try it**  Give the second player the name Mira. The default disappears.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)

### Lab 33 · Map.getOrInsert · Slide 16

getOrInsert creates a default entry only if a key is missing. push adds a name to the array that the method returns.

[Open the practice folder](examples/js/33-map/)

~~~js
const events = new Map();
events.getOrInsert("Quiz", []).push("Asha");
events.getOrInsert("Quiz", []).push("Kabir");

console.log(events.get("Quiz"));
document.querySelector("#result").textContent =
  events.get("Quiz").join(", ");
~~~

**Expected result**

~~~text
["Asha","Kabir"]
~~~

getOrInsertComputed(key, callback) calculates the default only for missing keys. WeakMap offers both methods too, with its own key rules.

**Try it**  Register Mira for the same event. What does the list contain?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert)

### Lab 34 · Iterator.concat · Slide 17

Iterator.concat reads each source in turn. take(3) limits the result to three names. toArray collects them into an array.

[Open the practice folder](examples/js/34-iterator/)

~~~js
const online = ["Asha", "Kabir"];
const gate = ["Mira", "Dev"];
const queue = Iterator.concat(online, gate);

const seats = queue.take(3).toArray();
console.log(seats);
document.querySelector("#result").textContent =
  seats.join(", ");
~~~

**Expected result**

~~~text
["Asha","Kabir","Mira"]
~~~

The combined iterator is lazy. Dev is not requested. Iterators are consumed, so make a new queue to start over.

**Try it**  Try take(2) and then take(4). Who gets the last seat?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat)

### Lab 35 · Array.fromAsync · Slide 18

An async generator produces values over time. Array.fromAsync returns a promise for the completed array. The module can use await.

[Open the practice folder](examples/js/35-async/)

~~~js
async function* scans() {
  yield "Asha";
  yield "Kabir";
}
const names = await Array.fromAsync(scans());
console.log(names);
document.querySelector("#result").textContent =
  names.join(", ");
~~~

**Expected result**

~~~text
["Asha","Kabir"]
~~~

Array.fromAsync can collect asynchronous data. The optional mapping function is also awaited. Only use it with a source that eventually finishes.

**Try it**  Add yield "Mira"; just after Kabir. Check the order.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fromAsync)

### Lab 36 · JSON source text · Slide 19

The reviver runs during JSON parsing. For this single number, context.source holds the original digits. A string keeps the ticket ID intact.

[Open the practice folder](examples/js/36-json/)

~~~js
const text = "9007199254740993";
console.log(JSON.parse(text));
const id = JSON.parse(text,
  (key, value, context) => context.source
);

console.log(id);
document.querySelector("#result").textContent =
  id;
~~~

**Expected result**

~~~text
9007199254740992
9007199254740993
~~~

The reviver receives source text for primitive values. Keeping the digits as a string preserves the ID. JSON.rawJSON and JSON.isRawJSON are related serialization APIs.

**Try it**  Replace the long number with 123. Why do both lines now look identical?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)

### Lab 37 · Uint8Array conversions · Slide 20

Each pair of hexadecimal digits encodes a byte. fromHex reads the bytes and toBase64 represents them as text.

[Open the practice folder](examples/js/37-bytes/)

~~~js
const tag = Uint8Array.fromHex("4a53");

console.log([...tag]);
console.log(tag.toBase64());
document.querySelector("#result").textContent =
  tag.toBase64();
~~~

**Expected result**

~~~text
[74,83]
SlM=
~~~

4a represents 74 and 53 represents 83. The reverse methods include fromBase64 and toHex. setFromHex and setFromBase64 write into an existing array.

**Try it**  Use "4142" instead of "4a53". The bytes now represent A and B.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromHex)

### Lab 38 · Error.isError · Slide 21

Error.isError tests the value itself. A plain string can have the same message and still be a different type.

[Open the practice folder](examples/js/38-error/)

~~~js
const results = [Error.isError(new Error("Full")),
  Error.isError("Full")];
console.log(results[0]);
console.log(results[1]);
document.querySelector("#result").textContent =
  results.join(" then ");
~~~

**Expected result**

~~~text
true
false
~~~

An error from another browser frame can fail a local instanceof Error check. Error.isError recognises actual errors across realms, including subclasses.

**Try it**  Try new TypeError("Full") instead. It is also an Error.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/isError)

### Lab 39 · Math.sumPrecise · Slide 22

Ordinary addition can round intermediate results. Math.sumPrecise sums the stored numeric inputs before rounding the total.

[Open the practice folder](examples/js/39-sum/)

~~~js
console.log(0.1 + 0.2 + 0.3);
console.log(Math.sumPrecise([0.1, 0.2, 0.3]));
document.querySelector("#result").textContent =
  Math.sumPrecise([0.1, 0.2, 0.3]);
~~~

**Expected result**

~~~text
0.6000000000000001
0.6
~~~

This reduces intermediate rounding errors. Inputs such as 0.1 are still binary approximations. It does not provide exact decimal arithmetic.

**Try it**  Compare the two methods with 1, 2 and 3. Both give 6.

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise)

### Lab 40 · Seating challenge · Slide 22

drop(1) skips the first name, Asha. take(2) chooses the next two. This works because Asha is first in this example.

[Open the practice folder](examples/js/40-seats/)

~~~js
const online = ["Asha", "Kabir"];
const gate = ["Mira", "Dev"];
const queue = Iterator.concat(online, gate);

const seats = queue.drop(1).take(2).toArray();
console.log(seats);
document.querySelector("#result").textContent =
  seats.join(" + ");
~~~

**Expected result**

~~~text
["Kabir","Mira"]
~~~

Challenge the class to reverse the groups and predict the new pair before running the code.

**Try it**  Reverse the queue order. Now the first name changes, so who gets skipped?

[Read the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat)

## jQuery

### Lab 01 · Meet the profile card · Slide 01

jQuery is a library written in JavaScript. Select the details paragraph, then toggle its visibility. Click twice to see both states.

[Open the practice folder](examples/jq/01-start/)

~~~js
$("#show").on("click", function () {
  $("#details").toggle();
  console.log($("#details").is(":visible"));
});
~~~

**Expected result**

~~~text
First click hides the details and prints false. Next click prints true.
~~~

The $ function finds an element using a selector. The .on() method listens for a click, and .toggle() changes whether you can see the details. Alex’s profile stays on the page.

**Try it**  Replace .toggle() with .hide(). What happens on the second click?

[Read the documentation](https://api.jquery.com/toggle/)

### Lab 02 · Select and act · Slide 02

A jQuery expression can select several elements, change them together and return the selection for the next method.

[Open the practice folder](examples/jq/02-plan/)

~~~js
const card = $(".profile");
card.find("p").addClass("hit");
console.log(card.find("p").length);
~~~

**Expected result**

~~~text
Alex’s details are highlighted. The console shows 1.
~~~

A selector identifies the target. The action is what happens to it. The .length property tells us how many matches we found.

**Try it**  Use find("h2") to highlight the title.

[Read the documentation](https://api.jquery.com/find/)

### Lab 03 · What is jQuery? · Slide 03

jQuery is a JavaScript library. Its functions help you search the DOM, handle events, animate elements and request data.

[Open the practice folder](examples/jq/03-library/)

~~~js
const wrapped = $("p");
const plain = document.querySelector("p");
console.log($.fn.jquery);
console.log(wrapped[0] === plain);
wrapped.text("Alex · CSE");
~~~

**Expected result**

~~~text
3.6.1
true
~~~

The browser already provides document.querySelector. The jQuery function comes from a library file. The wrapper offers methods like .text().

**Try it**  Change the selector in both lines to h2. Which element gets updated?

[Read the documentation](https://api.jquery.com/jQuery/)

### Lab 04 · Actions and events · Slide 04

In $(selector).action(), replace action with a method such as hide. Use .on() to choose when it runs.

[Open the practice folder](examples/jq/04-syntax/)

~~~js
$("#run").on("click", function () {
  $("p").hide();
  console.log($("p").length);
});
~~~

**Expected result**

~~~text
Click Hide text. Both paragraphs disappear. The count remains 2.
~~~

A hidden node still exists in the DOM. A removed node no longer matches a document query.

**Try it**  Replace hide with toggle. Click twice.

[Read the documentation](https://api.jquery.com/on/)

### Lab 05 · Load jQuery and wait · Slide 05

Load jQuery before your own script. This lab includes a local copy. The original presentation loads 3.7.1 from code.jquery.com.

[Open the practice folder](examples/jq/05-ready/)

~~~js
$(function () {
  $("#heading").css("color", "teal");
  console.log("Ready", $.fn.jquery);
});
~~~

**Expected result**

~~~text
The heading turns teal. The console prints Ready 3.6.1.
~~~

The shorthand $(function () { … }) performs the job of $(document).ready(handler). A separate CDN setup needs a connection. This runner deliberately keeps external requests off.

**Try it**  Change teal to purple. Save a complete HTML file to test it offline.

[Read the documentation](https://api.jquery.com/ready/)

### Lab 06 · Reading a selector · Slide 06

jQuery accepts CSS selectors and additional jQuery filters. An empty set has length zero. Most setters on it simply do nothing.

[Open the practice folder](examples/jq/06-rules/)

~~~js
$("#box").css("color", "teal");
$(".note").addClass("hit");
console.log($("p").length);
console.log($(".missing").length);
~~~

**Expected result**

~~~text
2
0
~~~

A dot identifies a class. Without it, note means a tag named note.

**Try it**  Remove the dot in .note. Does the yellow highlight remain?

[Read the documentation](https://api.jquery.com/category/selectors/)

### Lab 07 · Element selector · Slide 07

A tag selector finds every element with that tag name. Press Apply to change both paragraphs.

[Open the practice folder](examples/jq/07-tag/)

~~~js
$("#run").on("click", function () {
  $("p").css("color", "blue");
  console.log($("p").length);
});
~~~

**Expected result**

~~~text
After Apply, both paragraphs turn blue and the count is 2.
~~~

The click target and the styling targets can be different. One listener can update many elements.

**Try it**  Select button instead of p in the styling line. Try a yellow text colour.

[Read the documentation](https://api.jquery.com/element-selector/)

### Lab 08 · ID selector · Slide 08

Use a hash and a unique id to change one element. Press Change heading to replace Welcome.

[Open the practice folder](examples/jq/08-id/)

~~~js
$("#change").on("click", function () {
  $("#title").text("Heading changed!");
  console.log($("#title").text());
});
~~~

**Expected result**

~~~text
Click the button to see Heading changed!
~~~

An ID should be unique in the document. getElementById uses the plain value while jQuery uses a CSS selector.

**Try it**  Change #title to .title. Why does the text stay the same?

[Read the documentation](https://api.jquery.com/id-selector/)

### Lab 09 · Class selector · Slide 09

A class selector chooses all elements that share a class. Click Highlight and watch both messages.

[Open the practice folder](examples/jq/09-class/)

~~~js
$("#style").on("click", function () {
  $(".info").css("background-color", "yellow");
  console.log($(".info").length);
});
~~~

**Expected result**

~~~text
Click Highlight to colour both messages yellow.
~~~

One HTML element can have several classes. The class only needs to be one of the tokens in its class attribute.

**Try it**  Remove class="info" from the second paragraph. Run and click again.

[Read the documentation](https://api.jquery.com/class-selector/)

### Lab 10 · Universal and group selectors · Slide 10

An asterisk selects every element in scope. A comma joins alternatives. Watch which elements change colour.

[Open the practice folder](examples/jq/10-groups/)

~~~js
$("main *").css("font-family", "Georgia");
$("h1, p").css("color", "green");
console.log($("main *").length, $("h1, p").length);
~~~

**Expected result**

~~~text
Three elements use the font. Two turn green.
~~~

The plain $("*") selection can include the entire document. Scoping it to main keeps the example focused.

**Try it**  Add small to the comma list. All three turn green.

[Read the documentation](https://api.jquery.com/multiple-selector/)

### Lab 11 · Attributes and text · Slide 11

An attribute filter tests markup. The jQuery :contains() filter checks for a case-sensitive substring in the element’s text, including descendants.

[Open the practice folder](examples/jq/11-contains/)

~~~js
$("input[type='text']").css("border", "2px solid teal");
const words = $("p:contains('Hello')");
words.css("color", "red");
console.log(words.text());
~~~

**Expected result**

~~~text
The input has a teal border. Only Hello Alex turns red.
~~~

Native querySelector does not recognise :contains(). A native alternative can filter paragraphs by textContent.includes().

**Try it**  Change Hello to hello in the selector. Which line changes now?

[Read the documentation](https://api.jquery.com/contains-selector/)

### Lab 12 · Position filters · Slide 12

first, last and eq select positions within the current set. Even and odd use zero-based indexes, so the first item is even.

[Open the practice folder](examples/jq/12-filters/)

~~~js
const items = $("li");
items.first().css("color", "green");
items.eq(1).css("font-weight", "bold");
items.even().addClass("hit");
console.log(items.last().text());
console.log(items.odd().map((i, e) => e.textContent).get());
~~~

**Expected result**

~~~text
Grapes
["Banana","Grapes"]
~~~

The older selectors :first, :last, :eq(), :even and :odd are deprecated in jQuery 3.x. Use the corresponding methods. CSS :nth-child(1) counts from one.

**Try it**  Try .eq(-1) instead of .eq(1) to select the last item.

[Read the documentation](https://api.jquery.com/eq/)

### Lab 13 · Legacy filter syntax · Slide 12

Run the five positional selectors from the slide in jQuery 3.6.1. They are included here to help you read older examples.

[Open the practice folder](examples/jq/13-legacy/)

~~~js
for (const s of ["li:first", "li:last", "li:eq(1)",
                 "li:even", "li:odd"]) {
  console.log(s, $(s).map((i, el) => el.textContent).get());
}
~~~

**Expected result**

~~~text
Apple, Grapes, Banana, then Apple with Mango and Banana with Grapes.
~~~

These jQuery extensions do not work in native querySelectorAll. Prefer the methods in new code.

**Try it**  Compare $("li:eq(1)") with $("li").eq(1). Log their .text() results.

[Read the documentation](https://api.jquery.com/category/deprecated/deprecated-3.4/)

### Lab 14 · Forms and states · Slide 13

Select a course, choose whether to agree and press Check. The handler reads the controls at that moment.

[Open the practice folder](examples/jq/14-forms/)

~~~js
$("#check").on("click", function () {
  const yes = $("#agree").is(":checked");
  const course = $("option:selected").text();
  $("#reply").text(course + (yes ? " confirmed" : " pending"));
  console.log($(":input").length, yes, course);
});
~~~

**Expected result**

~~~text
Choose IT, tick I agree and click Check. You see IT confirmed and 3 true IT.
~~~

The jQuery :input selector includes the select and button. A plain input tag selector would find only the checkbox here.

**Try it**  Try the same selection with I agree unchecked.

[Read the documentation](https://api.jquery.com/input-selector/)

### Lab 15 · Attributes vs properties · Slide 13

The checked attribute describes the initial checkbox setting. The checked property gives its current state. Toggle the box and press Check.

[Open the practice folder](examples/jq/15-prop/)

~~~js
$("#check").on("click", () => {
  const box = $("#agree");
  console.log(box.attr("checked"), box.prop("checked"));
  $("#reply").text($("#course").val());
});
~~~

**Expected result**

~~~text
Untick and press Check. The attribute stays checked. The property becomes false.
~~~

Use .prop("checked") or .is(":checked") when you want the current state.

**Try it**  Remove checked from the HTML and repeat. The attribute now reads undefined.

[Read the documentation](https://api.jquery.com/prop/)

### Lab 16 · Hierarchy selectors · Slide 14

Relationships narrow a selector. Compare all nested paragraphs with direct children and later siblings.

[Open the practice folder](examples/jq/16-relations/)

~~~js
for (const s of ["div p", "div > p", "h2 + p", "h2 ~ p"]) {
  console.log(s, $(s).length);
}
$("div > p").addClass("hit");
~~~

**Expected result**

~~~text
div p 3
div > p 2
h2 + p 1
h2 ~ p 2
~~~

The section puts CSE one level deeper. It remains a descendant of div, but it is not a sibling of h2.

**Try it**  Move the CSE paragraph out of section. Predict the new numbers.

[Read the documentation](https://api.jquery.com/category/selectors/hierarchy-selectors/)

### Lab 17 · Traversal and filtering · Slide 14

Traversal changes where you search. Filtering keeps a subset of elements you already have.

[Open the practice folder](examples/jq/17-traversal/)

~~~js
const box = $("#box");
console.log(box.find("p").length);
console.log(box.children("p").length);
box.find("p").filter(":contains(CSE)").addClass("hit");
console.log($(".hit").closest("section").length);
~~~

**Expected result**

~~~text
3
2
1
~~~

Calling .filter("p") directly on box would test whether the div itself is a paragraph.

**Try it**  Replace .find("p").filter with .children("p").filter. No match remains.

[Read the documentation](https://api.jquery.com/find/)

### Lab 18 · Interactive profile · Slide 15

The class .profile identifies a card. A tag selects its heading. The ID #details targets the one paragraph the button can hide.

[Open the practice folder](examples/jq/18-profile/)

~~~js
$(".profile h2").css("color", "#2151cd");
$("#show").on("click", function () {
  $("#details").toggle();
  console.log($("#details").is(":visible"));
});
~~~

**Expected result**

~~~text
Click twice. The paragraph disappears and then returns.
~~~

A reusable class styles the whole component. Unique IDs keep the event and its target unambiguous in this single card.

**Try it**  Change .toggle() to .fadeToggle(350). Click after each animation finishes.

[Read the documentation](https://api.jquery.com/toggle/)

### Lab 19 · Complete profile code · Slide 16

The ready handler runs after the DOM is available. The click handler runs later, once for each activation.

[Open the practice folder](examples/jq/19-build/)

~~~js
$(function () {
  $("#show").on("click", function () {
    $("#details").toggle();
    console.log("Visible", $("#details").is(":visible"));
  });
});
~~~

**Expected result**

~~~text
The first click prints Visible false. The second prints Visible true.
~~~

The complete download includes the HTML, CSS, a local jQuery copy and your edited JavaScript. You can open that file without a CDN.

**Try it**  Open HTML and change Alex to your name. Run and download the working page.

[Read the documentation](https://api.jquery.com/ready/)

### Lab 20 · Slide and fade effects · Slide 16

Effects animate a visibility change. Choose slideToggle to change height or fadeToggle to change opacity.

[Open the practice folder](examples/jq/20-effects/)

~~~js
$("#show").on("click", () => {
  const ms = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350;
  $("#details").stop(true, true).slideToggle(ms);
});
~~~

**Expected result**

~~~text
Press the button to slide the details closed or open.
~~~

The duration becomes zero if the device requests reduced motion. The button stays on screen throughout.

**Try it**  Replace slideToggle with fadeToggle. Watch the difference.

[Read the documentation](https://api.jquery.com/slideToggle/)

### Lab 21 · Text and HTML · Slide 16

text inserts literal text. html parses a string as markup. This example uses a fixed, trusted string.

[Open the practice folder](examples/jq/21-text/)

~~~js
const label = "<strong>Alex</strong>";
$("#literal").text(label);
$("#markup").html(label);
console.log($("strong").length);
~~~

**Expected result**

~~~text
The first line shows the tags. The second shows Alex in bold. One strong element exists.
~~~

Use text for names and other untrusted inputs. Only parse markup whose origin and contents you control.

**Try it**  Try <em>Alex</em> instead. How many strong elements remain?

[Read the documentation](https://api.jquery.com/text/)

### Lab 22 · AJAX with local JSON · Slide 16

AJAX loads data asynchronously. Here a browser-created Blob supplies a tiny JSON file, so the class needs no server.

[Open the practice folder](examples/jq/22-ajax/)

~~~js
const data = JSON.stringify({ name: "Alex", course: "CSE" });
const file = new Blob([data], { type: "application/json" });
const url = URL.createObjectURL(file);
$.getJSON(url)
  .done(student => {
    $("#details").text(student.name + " · " + student.course);
    console.log(student.name);
  })
  .fail((xhr, state) => {
    $("#details").text("Could not read JSON");
    console.error(state);
  })
  .always(() => URL.revokeObjectURL(url));
~~~

**Expected result**

~~~text
Alex · CSE appears after the request. The console shows Alex.
~~~

A real application may request a server URL. This isolated runner permits local data and Blob URLs only. The object URL is released when the request ends.

**Try it**  Replace the first line with const data = "invalid"; and run. The failure handler displays an error.

[Read the documentation](https://api.jquery.com/jQuery.getJSON/)

### Lab 23 · Selector recap · Slide 17

Pick a rule and count the elements before changing them. Scope the wildcard to main so it counts only the quiz content.

[Open the practice folder](examples/jq/23-recap/)

~~~js
const rules = ["li", "#title", ".player", "main *",
  "h1, li", "input[name=team]", "ul > li", "li:first-child"];
for (const rule of rules) {
  console.log(rule, $(rule).length);
}
$("li").first().addClass("hit");
~~~

**Expected result**

~~~text
Counts in order are 3, 1, 2, 11, 4, 2, 3 and 1. Asha is highlighted.
~~~

Both the CSS rule and the jQuery method find Asha here. With two lists, :first-child can match twice while .first() still picks a single item.

**Try it**  Change li:first-child to li:last-child. Edit the last line to use .last() too.

[Read the documentation](https://api.jquery.com/category/selectors/)

### Lab 24 · Class challenge · Slide 18

Build a player list that responds even when someone joins later. Click Add, then click the new name.

[Open the practice folder](examples/jq/24-challenge/)

~~~js
$("#add").on("click", function () {
  $("<li>").text("Mira").appendTo("#list");
});
$("#list").on("click", "li", function () {
  $(this).toggleClass("hit");
  console.log($(this).text());
});
~~~

**Expected result**

~~~text
Click Add. Click Mira to highlight the new name and log Mira.
~~~

Delegation lets the stable parent handle clicks from future children. Direct handlers attached only to the old items would miss Mira.

**Try it**  Change Mira to your name. Can the same handler still highlight it?

[Read the documentation](https://api.jquery.com/on/)
