const SLIDES = {
 "js": [
  [
   "#js/start",
   "The College Quiz",
   "Which part of the quiz changes when you join a different team?",
   "The message in the paragraph",
   "The HTML filename",
   1,
   "The handler writes to the status paragraph. The page stays open."
  ],
  [
   "#js/basics",
   "What is JavaScript?",
   "Which declaration lets us reassign a score?",
   "const score = 2",
   "let score = 2",
   2,
   "A let binding can receive a new value. A const binding cannot be reassigned."
  ],
  [
   "#js/tree",
   "What is the DOM?",
   "Which name is list.children[1]?",
   "Asha",
   "Kabir",
   2,
   "The JavaScript index starts at zero. Kabir is the second element."
  ],
  [
   "#js/nodes",
   "Core, HTML and XML DOM",
   "In XML, does team match the tag Team?",
   "No",
   "Yes",
   1,
   "XML preserves the exact case of tag names."
  ],
  [
   "#js/shadow",
   "Light, shadow and virtual DOM",
   "Where can you look up a label inside an open shadow tree?",
   "document.querySelector only",
   "host.shadowRoot.querySelector",
   2,
   "Start the search inside the shadow root to reach its contents."
  ],
  [
   "#js/id",
   "What is a selector?",
   "Which argument finds id=\"title\" with getElementById?",
   "\"title\"",
   "\"#title\"",
   1,
   "A direct ID lookup expects the literal ID value."
  ],
  [
   "#js/class",
   "Direct element lookups",
   "Which method finds both team controls by name?",
   "getElementById(\"team\")",
   "getElementsByName(\"team\")",
   2,
   "The two radio controls share the same name attribute."
  ],
  [
   "#js/live",
   "First, all and live results",
   "Dev joins after querySelectorAll runs. How many players are in the saved list?",
   "2",
   "3",
   1,
   "The saved NodeList has static membership. A fresh query would see all three."
  ],
  [
   "#js/basic",
   "Basic CSS selectors",
   "Which rule means a list item with class guest?",
   "li .guest",
   "li.guest",
   2,
   "No space means both conditions must hold on the same element."
  ],
  [
   "#js/attributes",
   "Attribute operators",
   "Which selector matches the value Red by its last letter?",
   "[value$=\"d\"]",
   "[value^=\"d\"]",
   1,
   "The dollar operator tests the end. The caret tests the beginning."
  ],
  [
   "#js/child",
   "Parents, children and siblings",
   "Which selector gives only Kabir on the original list?",
   "li:first-child ~ li",
   "li:first-child + li",
   2,
   "Plus selects the next element sibling. Tilde includes Mira as well."
  ],
  [
   "#js/logic",
   "Position and conditions",
   "What does ul:has(.guest) select?",
   "The list with a guest",
   "The guest herself",
   1,
   "The selector outside the parentheses names the target."
  ],
  [
   "#js/checked",
   "Form states",
   "Which CSS rule finds only the current team radio?",
   "input[name=team]",
   "input[name=team]:checked",
   2,
   "The name matches both choices. The state narrows that to one."
  ],
  [
   "#js/join",
   "The Join event",
   "When should the handler read the selected team?",
   "Inside the click callback",
   "Only at page load",
   1,
   "The student can change teams before each click."
  ],
  [
   "#js/modern",
   "Modern JavaScript and ES2026",
   "Which one is a browser DOM API?",
   "Math.sumPrecise",
   "document.querySelector",
   2,
   "The browser supplies document. The language standard defines Math."
  ],
  [
   "#js/map",
   "Map.getOrInsert()",
   "What does getOrInsert do if a key already exists?",
   "Returns its stored value",
   "Always replaces its value",
   1,
   "The default is used only for a missing key."
  ],
  [
   "#js/iterator",
   "Iterator.concat()",
   "Two online names come first. Who gets the third seat?",
   "Dev",
   "Mira",
   2,
   "Mira is first in the second iterable."
  ],
  [
   "#js/async",
   "Array.fromAsync()",
   "What does Array.fromAsync return before await unwraps it?",
   "A promise",
   "The first name",
   1,
   "The promise resolves to an array after the source ends."
  ],
  [
   "#js/json",
   "Keeping the original ticket ID",
   "How can the JSON example preserve every original digit?",
   "Read context.source in the reviver",
   "Convert the rounded number back to text",
   1,
   "Stringifying the rounded number cannot recover the missing digit."
  ],
  [
   "#js/bytes",
   "Bytes, hex and Base64",
   "How many bytes does the hex string 4a53 represent?",
   "Four",
   "Two",
   2,
   "Each pair of hexadecimal digits represents one byte."
  ],
  [
   "#js/error",
   "Error.isError()",
   "Which value passes Error.isError?",
   "\"Full\"",
   "new Error(\"Full\")",
   2,
   "The second value is an error object. The first contains only text."
  ],
  [
   "#js/sum",
   "Math.sumPrecise() and recap",
   "Does sumPrecise turn binary floats into exact decimal values?",
   "No",
   "Yes",
   1,
   "It avoids intermediate rounding in the sum. The inputs still have their stored binary values."
  ]
 ],
 "jq": [
  [
   "#jq/start",
   "The profile card",
   "Does hiding Alex’s details remove the paragraph from the DOM?",
   "Yes",
   "No",
   2,
   "The paragraph stays in the tree and can be shown again."
  ],
  [
   "#jq/plan",
   "Select and act",
   "What does .find(\"p\") search?",
   "Descendants of the selected card",
   "Only the card itself",
   1,
   "find looks below the current element."
  ],
  [
   "#jq/library",
   "What is jQuery?",
   "Which is the programming language?",
   "jQuery",
   "JavaScript",
   2,
   "The jQuery library is written in JavaScript."
  ],
  [
   "#jq/syntax",
   "The basic pattern",
   "What does $(\"p\") do on its own?",
   "Builds a selection",
   "Hides the paragraphs",
   1,
   "An action such as .hide() is a separate method."
  ],
  [
   "#jq/ready",
   "Load the library first",
   "Which script must run first when a page uses $ from jQuery?",
   "The jQuery library",
   "Your script that calls $",
   1,
   "The library must define the function before you call it."
  ],
  [
   "#jq/rules",
   "What does a selector do?",
   "How many elements are in $(\".missing\") here?",
   "One",
   "Zero",
   2,
   "A valid selector with no matches gives an empty jQuery collection."
  ],
  [
   "#jq/tag",
   "Element selector",
   "Which selector matches both paragraph tags?",
   "$(\"p\")",
   "$(\"#p\")",
   1,
   "A bare tag name selects elements of that type."
  ],
  [
   "#jq/id",
   "ID selector",
   "How do you select the element whose ID is title?",
   "$(\".title\")",
   "$(\"#title\")",
   2,
   "The hash indicates the ID. A dot looks for a class."
  ],
  [
   "#jq/class",
   "Class selector",
   "Can two messages share the class info?",
   "Yes",
   "No",
   1,
   "Classes are reusable, so one styling call can update both messages."
  ],
  [
   "#jq/groups",
   "Universal and group selectors",
   "What does h1, p select?",
   "Paragraphs only inside headings",
   "Headings and paragraphs",
   2,
   "The comma joins alternatives into a single selection."
  ],
  [
   "#jq/contains",
   "Attributes and text content",
   "Does :contains(\"Hello\") match the lowercase word hello?",
   "No",
   "Yes",
   1,
   "The jQuery text filter is case-sensitive."
  ],
  [
   "#jq/filters",
   "Filters and indexes",
   "Which fruit does $(\"li\").eq(1) select?",
   "Apple",
   "Banana",
   2,
   "The matched set starts at index zero. Banana is second."
  ],
  [
   "#jq/forms",
   "Form and state selectors",
   "Which call reads the current state of the checkbox?",
   ".prop(\"checked\")",
   ".attr(\"checked\")",
   1,
   "The checked property follows the live state. The attribute records the default."
  ],
  [
   "#jq/relations",
   "Hierarchy selectors",
   "Which call finds the paragraph nested inside the section?",
   "$(\"#box\").children(\"p\")",
   "$(\"#box\").find(\"p\")",
   2,
   "find includes deeper descendants."
  ],
  [
   "#jq/profile",
   "Build the profile card",
   "Which target keeps the toggle button available?",
   "#details",
   ".profile",
   1,
   "The button sits outside the details paragraph but inside the profile."
  ],
  [
   "#jq/build",
   "Complete implementation",
   "How often should ready install the click handler on one preview?",
   "Once",
   "After every click",
   1,
   "Ready registers the handler once. Button clicks then call the registered function."
  ],
  [
   "#jq/recap",
   "Selector recap",
   "Which selector highlights both players but skips the guest?",
   "$(\"li\")",
   "$(\".player\")",
   2,
   "All three are list items, but only two share the player class."
  ],
  [
   "#jq/challenge",
   "One last challenge",
   "Why can the new name respond to clicks?",
   "The list handles bubbled clicks",
   "New elements have automatic handlers",
   1,
   "A delegated handler on the parent can handle clicks on later children."
  ]
 ]
};
/* The selected lab on each slide and a student check for understanding. */
function slideList(){
 const data=SLIDES[track];
 showBox(trackName(track)+' slides','<p>Choose a slide to open its demonstration.</p><div class="slideList">'+data.map(([path,title],i)=>'<a '+(active.slide===i+1?'aria-current="page"':'')+' href="'+path+'"><span>'+two(i+1)+'</span>'+esc(title)+'</a>').join('')+'</div>');
 const row=dialog.querySelector('[aria-current]');row?.scrollIntoView({block:'center'});
}
function question(l){
 const [path,name,q,a,b]=SLIDES[l.track][l.slide-1];
 return '<section class="quizcheck reveal"><div class="sectionHead"><h2>Check your understanding</h2><span>Slide '+two(l.slide)+'</span></div><p>'+esc(q)+'</p><div class="choices">'+[a,b].map((x,i)=>'<button data-answer="'+(i+1)+'"><i>'+(i?'B':'A')+'</i>'+esc(x)+'</button>').join('')+'</div><div class="answer" role="status"></div></section>'
}
function attachQuestion(l){
 const item=SLIDES[l.track][l.slide-1],ans=sel('.answer');
 all('[data-answer]').forEach(btn=>btn.onclick=()=>{
  const good=+btn.dataset.answer===item[5];
  all('[data-answer]').forEach(b=>b.className='');
  btn.className=good?'right':'wrong';
  ans.classList.toggle('good',good);ans.textContent=(good?'Correct. ':'Try again. ')+item[6];
 });
}
let stopTrace=()=>{};
function jqueryTrace(html,cb){
 const sandbox=document.createElement('iframe');sandbox.hidden=true;sandbox.title='jQuery selector checks';sandbox.setAttribute('sandbox','allow-scripts');
 const js='const quiz = document.querySelector("#quiz");\n'+
 'const data = [quiz,...quiz.querySelectorAll("*")];\n'+
 'addEventListener("message",e=>{if(e.source!==parent||typeof e.data!=="string")return;\n'+
 'let ids=null;try{const hits=$(document).find(e.data).get();ids=hits.map(n=>data.indexOf(n)).filter(i=>i!==-1)}catch{}\n'+
 'parent.postMessage({rule:e.data,ids},"*")});parent.postMessage({loaded:true},"*");';
 let saved='',ready=false;
 function receive(e){
   if(e.source!==sandbox.contentWindow)return;
   if(e.data?.loaded){ready=true;if(saved)sandbox.contentWindow.postMessage(saved,'*')}
   else if(typeof e.data?.rule==='string')cb(e.data.rule,e.data.ids);
 }
 addEventListener('message',receive);
 sandbox.srcdoc=pageCode({html,css:'',js},true,'tree');sel('.tracebox').append(sandbox);
 stopTrace=()=>{removeEventListener('message',receive);sandbox.remove();stopTrace=()=>{}};
 return rule=>{saved=rule;if(ready)sandbox.contentWindow.postMessage(rule,'*')};
}
