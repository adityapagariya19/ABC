/* ScriptLab · classroom navigation, demonstrations and side-by-side exercises */
const app=document.getElementById('app'), dialog=document.getElementById('dialog');
const sel=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const byId=(t,id)=>LESSONS.find(l=>l.track===t&&l.id===id);
const trackName=t=>t==='js'?'JavaScript':'jQuery';
const url=l=>'#'+l.track+'/'+l.id;
const two=n=>String(n).padStart(2,'0');
let track='',active=null,timer,notification,observer,partsTimer,screenMode=false;
const button=(action,icon,label,cl='')=>'<button class="'+cl+'" data-action="'+action+'" aria-label="'+label+'" title="'+label+'">'+ico(icon)+(cl.includes('only')?'':'<span>'+label+'</span>')+'</button>';
function toast(s){let box=sel('#toast');box.textContent=s;box.classList.add('show');clearTimeout(notification);notification=setTimeout(()=>box.classList.remove('show'),2100)}
function showBox(title,body){
 dialog.innerHTML='<div class="boxhead"><h2>'+esc(title)+'</h2>'+button('close','close','Close','only ic')+'</div>'+body;
 if(!dialog.open)dialog.showModal();
}
function header(t){
 const dark=document.documentElement.dataset.theme==='dark';
 return '<header class="top"><div class="inner">'+(t&&t!=='compare'?button('contents','menu','Lessons','ic only mobile'):'')+brand()+
 (t&&t!=='compare'?'<span class="divider"></span><button class="switch" data-action="tracks">'+trackName(t)+ico('down',15)+'</button>':'')+
 '<nav class="tools">'+(t?button('focus',screenMode?'menu':'screen',screenMode?'Exit present':'Present','navbtn pr'):'')+
 '<a href="#compare/id" class="navbtn compareBtn" title="Compare examples" aria-label="Compare">'+ico('compare')+'<span>Compare</span></a>'+
 '<button data-action="search" class="searchBtn" aria-label="Search lessons">'+ico('search',18)+'<span>Search lessons</span><kbd>'+(navigator.platform.includes('Mac')?'⌘':'Ctrl')+' K</kbd></button>'+
 button('theme',dark?'sun':'moon',dark?'Light mode':'Dark mode','ic only theme')+'</nav></div></header>'
}
function home(){
 screenMode=false;document.body.classList.remove('present');
 const card=(t,copy)=>{
  const js=t==='js',list=LESSONS.filter(l=>l.track===t);
  return '<a class="track '+(js?'yellow':'blue')+'" href="#'+t+'/start"><div class="orbit"></div>'+objectArt(t)+
   '<div class="trackText"><div class="count">'+ico('lab',16)+CHAPTERS[t].length+' chapters</div><h2>'+trackName(t)+'</h2><p>'+copy+'</p></div>'+
   '<span class="start">'+ico('run',16)+' Open '+trackName(t)+'</span></a>'
 };
 app.innerHTML=header('')+'<div class="home"><main id="main" tabindex="-1"><div class="hero"><h1>Choose your <span>playground<svg viewBox="0 0 370 22" preserveAspectRatio="none" aria-hidden="true"><path d="M5 16Q138 -3 363 10" stroke="currentColor" stroke-width="7" fill="none" stroke-linecap="round"/></svg></span>.</h1><p>Start with a story. Then try the code yourself.</p></div><div class="tracks">'+
 card('js','Build a quiz signup and explore the DOM, selectors and ES2026.')+
 card('jq','Bring Alex’s profile to life with selectors, events and effects.')+
 '</div><button class="homeCompare" data-action="compare">'+ico('compare',20)+'<span>Compare JavaScript and jQuery</span></button></main><footer>Created by <strong>Aditya Pagariya</strong></footer></div>';
 all('.track').forEach(el=>{
  el.onpointermove=e=>{
   if(reduced()||e.pointerType==='touch')return;
   const r=el.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
   el.style.setProperty('--ry',dx*24+'deg');el.style.setProperty('--rx',-dy*23+'deg');el.style.setProperty('--dx',dx*14+'px');el.style.setProperty('--dy',dy*13+'px')
  };
  el.onpointerleave=()=>['--ry','--rx','--dx','--dy'].forEach(p=>el.style.removeProperty(p))
 })
}
function search(){
 showBox('Find a lesson','<label class="lookup">'+ico('search')+'<input id="term" type="search" aria-label="Search by topic, method or slide" placeholder="Try shadow, :checked or getElementById"></label><div id="results"></div>');
 const field=sel('#term'),show=()=>{
 const q=field.value.trim().toLowerCase().split(/\s+/);
 let res=LESSONS.map(l=>{
  const title=(trackName(l.track)+' '+l.title+' slide '+l.slide).toLowerCase(),body=[url(l),l.desc,l.js,l.why,l.group,l.parts.flat()].join(' ').toLowerCase();
  return {l,rank:q.reduce((n,word)=>n+(title.includes(word)?2:body.includes(word)?1:-1000),0)};
 }).filter(x=>x.rank>=0).sort((a,b)=>b.rank-a.rank);
 sel('#results').innerHTML=res.map(({l})=>'<a href="'+url(l)+'"><span class="chip '+l.track+'">'+(l.track==='js'?'JS':'jQ')+'</span><b>'+esc(l.title)+'</b><small>Slide '+two(l.slide)+'</small></a>').join('')||'<p>No match. Try a shorter method name.</p>';
 sel('#results').scrollTop=0;
 };
 field.oninput=show;field.onkeydown=e=>{if(e.key==='Enter')sel('#results a')?.click()};show();field.focus();
}
function anatomy(l){
 return '<section class="words" aria-label="Syntax breakdown"><div class="tokenLine">'+l.parts.map(([s],i)=>'<button class="token" data-i="'+i+'">'+esc(s)+'</button>').join('')+'<button class="explain" title="Step through the highlighted parts">'+ico('run',13)+' Play</button></div><div class="definition"><span id="step"></span><span id="meaning"></span></div></section>'
}
function attachParts(l){
 let current=0,loop=false;
 const play=sel('.explain');
 function step(i){
  if(l.id==='tree')editorList.get(0)?.step?.(i);current=i;all('.token').forEach((b,n)=>b.setAttribute('aria-pressed',n===i?'true':'false'));
  sel('#step').textContent=(i+1)+' / '+l.parts.length;
  sel('#meaning').textContent=l.parts[i][1];
  if(!reduced())sel('#meaning').animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:240});
 }
 function stop(){loop=false;clearInterval(partsTimer);play.innerHTML=ico('run',13)+' Play'}
 all('.token').forEach((b,i)=>b.onclick=()=>{stop();step(i)});
 play.onclick=()=>{if(loop){stop();return}loop=true;step(0);play.innerHTML=ico('pause',13)+' Pause';partsTimer=setInterval(()=>{if(current>=l.parts.length-1){stop();return} step(current+1)},2400)};
 step(0);
}
const nativeRules=['#title','.player','li','.guest','#quiz > li','#list > li','li + li','li:first-child','li:nth-child(2)','li:not(.player)','input:checked','ul:has(.guest)'];
let tracerRules=[];
function traceView(){
 tracerRules=track==='jq'?['#title','.player','li:contains("Mira")','li:eq(1)','li:even','li:first','li:last',':input',':checked','#list > li','li + li','li:not(.player)']:nativeRules;
 return '<section class="trace reveal"><div class="sectionHead"><h2>Which elements match?</h2><span class="matchcount" aria-live="polite"></span></div><p>Test a '+(track==='jq'?'jQuery selector':'CSS selector')+' on the original quiz. The highlighted nodes are the matches.</p><div class="tracebox"><div class="presets">'+tracerRules.map((s,i)=>'<button data-rule="'+i+'">'+esc(s)+'</button>').join('')+'</div>'+
 '<form id="testRule"><input type="text" aria-label="Selector to test" spellcheck="false"><button>Find matches</button></form>'+
 '<div id="tree"></div></div></section>';
}
function attachTrace(l){
 const sample=document.createElement('template');sample.innerHTML=byId('js','tree').html;
 const root=sample.content, nodes=Array.from(root.querySelectorAll('*')),tree=sel('#tree');
 const name=n=>n.tagName.toLowerCase()+(n.id?'#'+n.id:n.className?'.'+n.className:n.name?'['+n.value+']':'');
 const draw=n=>'<li><span data-node="'+nodes.indexOf(n)+'" '+(l.quiz&&n.matches('li')?'role="button" tabindex="0" aria-label="Choose '+esc(n.textContent)+'"':'')+'>'+esc(name(n))+(n.matches('li,h1,p,button')?'<small>'+esc(n.textContent)+'</small>':'')+'</span>'+(n.children.length?'<ul>'+Array.from(n.children).map(draw).join('')+'</ul>':'')+'</li>';
 tree.innerHTML='<ul>'+draw(nodes[0])+'</ul>';
 if(l.quiz)all('#tree [role=button]').forEach((b,i)=>{
  b.onclick=()=>{const o=editorList.get(0);o.frame.contentWindow.postMessage({channel:o.token,action:'pick',idx:i},'*');toast('Picked '+b.querySelector('small').textContent+' in the form')};
  b.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();b.click()}}
 });
 const input=sel('#testRule input'),counter=sel('.matchcount');
 const jq=l.track==='jq';
 let send;
 if(jq)send=jqueryTrace(sample.innerHTML,(rule,ids)=>{
  if(rule===input.value)paint(rule,ids?ids.map(i=>nodes[i]):null);
 });
 function select(rule){
  input.value=rule;
  if(!rule||rule.length>240){paint(rule,null);return}
  if(jq){send(rule);return}
  try {paint(rule,[...root.querySelectorAll(rule)])}catch{paint(rule,null)}
 }
 function paint(rule,matches){
  counter.textContent=matches?matches.length+' match'+(matches.length===1?'':'es'):'Invalid selector';
  matches=matches||[];
  all('[data-rule]').forEach(b=>b.setAttribute('aria-pressed',String(rule===tracerRules[b.dataset.rule])));
  all('[data-node]').forEach((el,i)=>{
   let hit=matches.includes(nodes[i]);el.classList.toggle('hit',hit);
   if(hit&&!reduced())el.animate([{scale:'.91'},{scale:'1.09'},{scale:'1'}],{duration:410,delay:60*matches.indexOf(nodes[i])});
  })
 }
 all('[data-rule]').forEach((b,i)=>b.onclick=()=>select(tracerRules[i]));
 sel('#testRule').onsubmit=e=>{e.preventDefault();select(input.value.trim())};
 select(({legacy:'li:first',filters:'li:eq(1)',contains:'li:contains("Mira")',id:'#title',tag:'li',checked:'input:checked',logic:'li:not(.player)',position:'li:nth-child(2)',forms:'input:checked',siblings:'li + li',child:'#quiz > li',name:'input[name=team]',attributes:'input[value^="B"]',groups:'.player, .guest',tree:'#list',relations:'#list > li'})[l.id]||'.player');
}
function lesson(l){
 const intro=l.id==='start';
 const needs=l.requires&&!supported(l.requires)&&l.alt;
 const showTrace=l.track==='js'?[3,6,7,8,9,10,11,12,13,14].includes(l.slide):[6,7,8,9,10,11,12,13,14,17].includes(l.slide);

 const link=l.track==='js'?({live:'live',first:'first',all:'first',name:'state',class:'class',tag:'class',join:'join',start:'join',checked:'state',child:'child',shadow:'roots',style:'class'})[l.id]:({tag:'class',class:'class',profile:'toggle',forms:'state',text:'text',relations:'child',traversal:'child',start:'toggle',filters:'position',legacy:'position',prop:'state',build:'toggle'})[l.id];
 const frameClass=l.quiz?' hasQuiz':'';
 app.innerHTML=header(l.track)+chapterBar(l)+'<main id="main" class="lesson'+frameClass+'" tabindex="-1">'+
 (intro?poster(l.track):'')+
 '<div id="workbench" class="'+(intro?'openIntro':'')+'">'+
 (intro?'<div class="taskTitle"><h2>'+(l.track==='js'?'Register and play':'Try the profile button')+'</h2><button class="softLink" data-action="film">'+ico('run',13)+' Replay story</button></div>':
 '<div class="sectionHead"><h1>'+esc(l.title)+'</h1><button class="softLink" data-action="film">'+ico('run',13)+' '+(l.track==='js'?'What is College Quiz?':'What is jQuery?')+'</button></div>')+
 '<p class="summary">'+esc(l.desc)+'</p>'+chapterTools(l)+
 (needs?'<div class="noted"><span>This browser lacks this feature. A separate example illustrates the result.</span><button id="native">Show original</button></div>':'')+
 editor(0)+(l.quiz?'<div class="keynote"><span><i></i>Your choice</span><span><i></i>Code match</span><span>Select a name in the tree or the signup form.</span></div>':'')+anatomy(l)+'</div><div class="readout reveal"><div><h3>'+ico('screen',18)+' Example result</h3><p class="expected">'+esc(l.out)+'</p></div><div><h3>'+ico('edit',17)+' Your turn</h3><p>'+esc(l.trial)+'</p></div></div>'+
 '<section class="explainBox reveal"><h2>How it works</h2><p>'+esc(l.why)+'</p>'+
 (l.id==='ready'?'<pre class="snippet">'+esc('<script src="https://code.jquery.com/jquery-3.7.1.min.js"><\/script>\n<script src="app.js"><\/script>')+'</pre>':'')+
 '<div class="linkRow"><a href="#compare/'+(link||'id')+'">'+ico('compare',18)+' Compare code</a><a rel="noopener noreferrer" target="_blank" href="'+esc(l.url)+'">'+ico('book',17)+' '+(l.track==='js'?'MDN reference':'jQuery reference')+'</a></div></section>'+
 (showTrace?traceView():'')+question(l)+
 '<details class="guide reveal"><summary>Running and saving code</summary><p>HTML creates the elements. CSS styles them. JavaScript runs after the page is built. Edit a tab and press Run or Ctrl / ⌘ + Enter. Run rebuilds the page. The quiz restores your student and team when they are still available. Reset clears both choices. Change tabs freely. Switching examples discards your edits.</p><p>Copy the active tab using the top copy icon. Copy all includes a complete HTML file. The download button saves a working page with the scripts included. Open the downloaded page and use browser developer tools for logs.</p><p>Preview scripts run in an isolated frame. The console shows JavaScript errors. Browsers can recover from malformed HTML or ignore invalid CSS silently. Avoid endless loops. Only run code you understand.</p></details>'+
 chapterEnd(l)+'</main>';
 const obj=mount(0,l);attachStudio(obj,l);attachParts(l);attachQuestion(l);if(showTrace)attachTrace(l);
 if(needs)sel('#native').onclick=e=>{obj.using=!obj.using;obj.reset();e.target.textContent=obj.using?'Show original':'Show alternative';sel('.noted span').textContent=obj.using?'Showing a compatible example for this browser.':'The original needs a newer browser. An error below is expected.'};
 updateFlow();
}


const pairs=[];
function pair(id,title,why,source,one,two,library=false,html){
 const l=byId(...source.split('/'));
 if(l.quiz){
   [one,two].forEach((side,i)=>{
     const q=l.js.slice(l.js.indexOf('// Shared quiz controls.'));
     if(id!=='join')side[2]+='\n\n'+(i&&library?CLICK_JQ:CLICK_JS);
     side[2]+='\n\n'+q;
   });
 }
 pairs.push({id,title,why,sides:[one,two].map(([t,desc,js],i)=>({...l,quizTrack:l.track,track:i&&library?'jq':'js',title:t,desc,html:html||l.html,js}))});
}
pair('id','JavaScript vs jQuery','Both change one heading. JavaScript is the language. jQuery adds a library function, a collection wrapper and methods for working with that collection.','js/id',
 ['JavaScript','A direct ID lookup returns an element or null.','const h = document.getElementById("title");\nh.textContent = "Quiz is open";\nconsole.log(h.textContent);'],
 ['jQuery','The CSS # identifies the ID. .text() changes the matched content.','const h = $("#title");\nh.text("Quiz is open");\nconsole.log(h.text());'],true);
pair('class','Style a group','Both outline the two players in gold. Change .player to .guest in both editors. Which person changes colour?','js/class',
 ['JavaScript','Iterate over the matching nodes.','const group = document.querySelectorAll(".player");\ngroup.forEach(p => p.classList.add("hit"));\nconsole.log(group.length);'],
 ['jQuery','addClass applies to every element in the set.','const group = $(".player");\ngroup.addClass("hit");\nconsole.log(group.length);'],true);
pair('join','Handle a click','Pick a student and press Join in each preview. Change teams and try again. Both versions read the current radio value inside the handler.','js/join',
 ['addEventListener','A DOM event listener receives the click.',CLICK_JS],
 ['.on()','The library wraps listener registration.',CLICK_JQ],true);
pair('toggle','Show and hide','Press the button in each card. Both keep the paragraph in memory. The first flips its hidden property. The second uses jQuery’s display handling.','jq/profile',
 ['HTML hidden','Switch a native boolean property.','const p = document.getElementById("details");\ndocument.getElementById("show")\n  .addEventListener("click", () => {\n    p.hidden = !p.hidden;\n    console.log(!p.hidden);\n  });'],
 ['jQuery .toggle()','One method handles both actions.',byId('jq','start').js],true);
pair('direct','ID vs CSS query','Both select the heading. The ID method expects a literal value. A CSS query accepts IDs, classes and compound rules.','js/id',
 ['getElementById','Only the ID string, without a hash.','const h = document.getElementById("title");\nh.classList.add("hit");\nconsole.log(h.textContent);'],
 ['querySelector','A hash is part of the CSS ID selector.','const h = document.querySelector("#title");\nh.classList.add("hit");\nconsole.log(h.textContent);']);
pair('first','First vs all','One match gives one node. All matches give a static NodeList, even if only one element matches. Test .guest and .absent.','js/first',
 ['querySelector','An element or null.','const first = document.querySelector(".player");\nfirst?.classList.add("hit");\nconsole.log(first?.textContent ?? null);'],
 ['querySelectorAll','Zero or more elements.','const all = document.querySelectorAll(".player");\nall.forEach(el => el.classList.add("hit"));\nconsole.log(all.length);']);
const insert='\nconst li = document.createElement("li");\nli.className = "player";\nli.textContent = "Dev";\ndocument.querySelector("#list").append(li);\nfor (const p of group) p.classList.add("hit");\nconsole.log(group.length);';
pair('live','Live vs static','Dev joins both pages after the lookup. Only the live collection automatically includes Dev. Look for the yellow background.','js/live',
 ['Live HTMLCollection','Membership updates when Dev joins.','const group = document.getElementsByClassName("player");'+insert],
 ['Static NodeList','Membership stays as it was at query time.','const group = document.querySelectorAll(".player");'+insert]);
pair('child','Descendants vs children','The CSE paragraph sits inside another section, one level below the direct children.','jq/relations',
 ['.find("p")','Look through all descendants.','$("#box").find("p").addClass("hit");\nconsole.log($(".hit").length);'],
 ['.children("p")','Look one level down.','$("#box").children("p").addClass("hit");\nconsole.log($(".hit").length);'],true);
pairs.at(-1).sides[0].track='jq';
pair('position','First match vs first child','Each list starts with a fruit. One method narrows the entire set. One rule tests each item against its own parent.','jq/filters',
 ['.first()','Only the first match in the whole set.','$("li").first().addClass("hit");\nconsole.log($(".hit").length);'],
 [':first-child','One first child per list.','$("li:first-child").addClass("hit");\nconsole.log($(".hit").length);'],true,'<ul><li>Apple</li><li>Banana</li></ul>\n<ul><li>Mango</li><li>Grapes</li></ul>');
pairs.at(-1).sides[0].track='jq';
pair('text','Plain text vs HTML','Compare what the browser displays for the same trusted string. Always use plain text for untrusted content.','jq/text',
 ['.text()','Angle brackets stay visible.','$("#literal").text("<strong>Alex</strong>");\nconsole.log($("strong").length);'],
 ['.html()','The browser creates an element.','$("#literal").html("<strong>Alex</strong>");\nconsole.log($("strong").length);'],true);
pairs.at(-1).sides[0].track='jq';
pair('state','Initial vs current state','Untick both checkboxes and press Check in each panel. The HTML attribute remains present. The current boolean property changes.','jq/prop',
 ['.attr("checked")','Read the original attribute.','$("#check").on("click", () => {\n  $("#reply").text($("#agree").attr("checked"));\n});'],
 ['.prop("checked")','Read the live property.','$("#check").on("click", () => {\n  $("#reply").text(String($("#agree").prop("checked")));\n});'],true);
pairs.at(-1).sides[0].track='jq';
const shadowCode='const host = document.querySelector("#badge");\nconst root = host.attachShadow({mode:"open"});\nroot.innerHTML = \'<b id="team">Blue team</b>\';\n';
pair('roots','Document vs shadow root','The same visible label is inside a shadow tree. Which root can see it?','js/shadow',
 ['document','Search the outer tree.',shadowCode+'console.log(document.querySelector("#team"));'],
 ['shadowRoot','Search the component’s open root.',shadowCode+'const label = root.querySelector("#team");\nlabel.style.color = "green";\nconsole.log(label.textContent);']);
function compare(id){
 const p=pairs.find(x=>x.id===id)||pairs[0];
 app.innerHTML=header('compare')+'<main class="compareMain" id="main" tabindex="-1"><div class="cmpControls"><a href="#home">'+ico('home',16)+' Home</a><label>Compare <select id="selectPair" aria-label="Comparison">'+pairs.map(x=>'<option value="'+x.id+'" '+(x===p?'selected':'')+'>'+esc(x.title)+'</option>').join('')+'</select></label><button id="both" class="run">'+ico('run',15)+' Run both</button></div><h1>'+esc(p.title)+'</h1><p class="summary">'+esc(p.why)+'</p><div class="twoLabs">'+p.sides.map((l,i)=>'<section><h2><span class="chip '+l.track+'">'+(l.track==='js'?'JS':'jQ')+'</span>'+esc(l.title)+'</h2><p>'+esc(l.desc)+'</p>'+editor(i)+'</section>').join('')+'</div></main>';
 p.sides.forEach((x,i)=>mount(i,x));sel('#selectPair').onchange=e=>location.hash='compare/'+e.target.value;
 sel('#both').onclick=()=>editorList.forEach(o=>o.run());
}
let lastBook='',jumpList=0;
function go(){
 const oldBook=active?active.track+'-'+book(active):'';
 const oldY=scrollY,openList=sel('.methods:not([hidden])')?.scrollTop??0;
 const changeTopic=focusTab==='topics';
 stopFilm();clearInterval(phaseTimer);stopTrace();clearInterval(partsTimer);clearTimeout(timer);observer?.disconnect();editorList.clear();dialog.close();
 let [t,id]=(location.hash.slice(1)||'home').split('/');track=t;active=null;
 if(t==='js'||t==='jq'){active=byId(t,id)||byId(t,'start');lesson(active)}
 else if(t==='compare')compare(id);
 else home();
 document.title=(active?active.title+' · '+trackName(track):t==='compare'?'Compare code':'JavaScript & jQuery')+' · ScriptLab';
 const same=active&&oldBook===active.track+'-'+book(active)&&changeTopic&&active.id!=='start';
 window.scrollTo({top:same?Math.min(oldY,100):0,behavior:'instant'});sel('#main')?.focus({preventScroll:true});
 if(same&&sel('.methods')){const m=sel('.methods'),a=m.querySelector('[aria-current]');if(a&&a.offsetTop>openList&&a.offsetTop+65<openList+m.clientHeight)m.scrollTop=openList}
 updateFlow();
 if(!reduced()&&'IntersectionObserver'in window){
  observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('appear');observer.unobserve(e.target)}}),{rootMargin:'0px 0px 45px 0px'});
  all('.reveal').forEach(el=>{el.classList.add('wait');observer.observe(el)});
 }
}
function focusMode(){
 screenMode=!screenMode;document.body.classList.toggle('present',screenMode);
 const b=sel('[data-action="focus"]');if(b)b.outerHTML=button('focus',screenMode?'menu':'screen',screenMode?'Exit present':'Present','navbtn pr');
 if(screenMode)toast(active?'← / → slides    ·    Shift + ← / → examples    ·    Esc to exit':'Press Esc to exit Present mode');
 window.dispatchEvent(new Event('resize'))
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(a){
  if(a.classList.contains('skip')){e.preventDefault();sel('#main')?.focus();return}
  if(dialog.open)dialog.close();
  if(a.hash===location.hash){
   if(a.closest('.methods'))editorList.get(0)?.show('js');
   else if(a.closest('.quickpick'))practice();
   else window.scrollTo(0,0);
  }
 }
 const b=e.target.closest('[data-action]');
 if(!b)return;
 switch(b.dataset.action){
  case 'theme':{
   const d=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=d?'light':'dark';
   try{localStorage.setItem('sl.theme',d?'light':'dark')}catch{}
   b.outerHTML=button('theme',d?'moon':'sun',d?'Dark mode':'Light mode','ic only theme');break}
  case 'film':playFilm(track);break;
  case 'practice':practice();break;
  case 'tracks':showBox('Choose a playground','<div class="tracklinks"><a href="#js/start">JavaScript</a><a href="#jq/start">jQuery</a><a href="#home">Home</a></div>');break;
  case 'contents':showBox(trackName(track),index(track));break;
  case 'slides':slideList();break;
  case 'search':search();break;
  case 'compare':location.hash='compare/id';break;
  case 'focus':focusMode();break;
  case 'close':dialog.close();break;
 }
});
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();return}
 if(document.querySelector(".screening")||dialog.open||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.key==='Escape'&&screenMode)focusMode();
 if(active&&screenMode&&['ArrowLeft','ArrowRight'].includes(e.key)){
  const ar=LESSONS.filter(l=>l.track===track),delta=e.key==='ArrowLeft'?-1:1;
  let dest=SLIDES[track][active.slide-1+delta]?.[0];
  if(e.shiftKey){const l=ar[ar.indexOf(active)+delta];dest=l?url(l):null}
  if(dest){e.preventDefault();location.hash=dest}
 }
});
addEventListener('hashchange',go);go();

