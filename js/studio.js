const CLICK_JS = "const register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});";
const CLICK_JQ = "const register = setupQuiz();\n\n$(\"#join\").on(\"click\", function () {\n  const student = $('#list [aria-pressed=\"true\"]')[0];\n  const team = $('input[name=\"team\"]:checked').val();\n  register(student, team);\n});";
/* A short animated campus story. Everything is local, including the score. */
let stopFilm = () => {};
function campus(t){
 const dusk=t==='jq';
 const range=n=>Array.from({length:n},(_,i)=>i);
 let windows=(x,n,y)=>range(n).map(i=>'<g transform="translate('+(x+i*67)+' '+y+')"><rect width="40" height="49" fill="#e99d72"/><rect width="36" height="46" fill="url(#glass)"/><path fill="#fbdcae" d="M17 0h3v46h-3zM0 12h36v3H0z"/><path d="M-5 46H41V51H-5Z" fill="#ede0cf"/></g>').join('');
 const floof=range(14).map(i=>'<circle cx="'+(i*105-40)+'" cy="'+(415+Math.sin(i*6)*75)+'" r="'+(55+i%4*19)+'"/>').join('');
 const glass=dusk?'#ffe49b':'#bbeeff';
 const tower='<g transform="translate(771 185)"><path fill="#d28769" d="M0 24H171V337H0Z"/><path fill="#ffe2b9" d="M0 24H140V337H0Z"/><path d="M-8 38L71-42L152 38" fill="#5e5489"/><path d="M-10 38L71-33L149 38Z" fill="#ffedd1"/><path d="M0 38H140V50H0Z" fill="#fff1bf"/><path d="M146 36L71-42H103L181 36Z" fill="#333b6c"/><path d="M70-34v-69" stroke="#302f5e" stroke-width="5"/><path class="flag" d="M72-102C98-113 106-91 138-101L132-70C100-60 98-82 72-71Z" fill="#ff6145"/><circle cx="70" cy="97" r="38" fill="#44537a"/><circle cx="70" cy="97" r="32" fill="#fff3cb"/><path d="M70 71V97L92 105" stroke="#384675" stroke-width="6" stroke-linecap="round"/><path d="M0 151H140V164H0Z" fill="#edb18d"/><path d="M25 330V247A44 44 0 0 1 113 247V330Z" fill="url(#glass)"/><path d="M69 200V330" stroke="#f2c99e" stroke-width="4"/></g>';
 const cloud=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 38Q8 13 43 15T86 8Q100-22 153-19Q182-41 209-25Q246-37 278 4Q329 0 347 26L394 30L400 38Z" fill="#fffbdd"/><path d="M46 38Q61 23 103 31Q140 13 179 29L219 19Q271 10 296 30L393 38Z" fill="#ffcbb9"/></g>';
 return '<svg aria-hidden="true" class="campus" viewBox="0 0 1200 544" preserveAspectRatio="xMidYMid slice">'+
 '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+(dusk?'#312865':'#4784e3')+'"/><stop offset=".4" stop-color="'+(dusk?'#b47de7':'#85daf5')+'"/><stop offset=".83" stop-color="#ffcb94"/></linearGradient><linearGradient id="glass" x2="0" y2="1"><stop stop-color="#304879"/><stop offset="1" stop-color="'+glass+'"/></linearGradient><radialGradient id="light"><stop stop-color="#fff9c4"/><stop offset=".23" stop-color="#ffdf77" stop-opacity=".53"/><stop offset="1" stop-color="#ffc65d" stop-opacity="0"/></radialGradient><linearGradient id="wall" x2=".1" y2="1"><stop stop-color="#f3ba89"/><stop offset="1" stop-color="#ffdfb1"/></linearGradient></defs>'+
 '<rect width="1200" height="544" fill="url(#sky)"/><g class="drift">'+cloud(40,75,1)+cloud(490,163,.58)+cloud(975,105,.8)+cloud(90,263,1.35)+'</g>'+
 '<circle cx="651" cy="221" r="54" fill="#fffbe0"/><circle cx="651" cy="221" r="287" fill="url(#light)"/>'+
 range(24).map(i=>'<path d="M'+i*56+' 470v-'+(65+Math.cos(i*17)*50)+'h68v133Z" fill="#887da4" opacity=".55"/>').join('')+
 '<path d="M0 432Q123 331 181 361T309 340T524 330T728 371L1220 316V540H0Z" fill="#577dae"/><g class="building"><path d="M329 324H1220V536H329Z" fill="url(#wall)"/><path d="M315 322L345 285H1220V322Z" fill="#535780"/><path d="M315 321H1220V334H315Z" fill="#fff3d6"/><path d="M327 399H1240V414H327Z" fill="#e9a880"/>'+windows(349,13,341)+windows(349,13,425)+tower+'</g><g fill="#466575">'+floof.replaceAll('cy="4','cy="5')+'</g>'+
 '<g class="birds">'+range(5).map(i=>'<path d="M'+(389+i*42)+' '+(90+Math.sin(i)*33)+'q8-3 15 6 3-8 13-11" stroke="#4c5a78" stroke-width="3.6" fill="none" stroke-linecap="round"/>').join('')+'</g>'+
 '<g class="plane"><path d="M35 30L108 4 56 49 52 34Z" fill="#fffeeb"/><path d="M52 35L108 4 63 38 58 55Z" fill="#c1e5fe"/><path d="M63 38L108 4 78 52Z" fill="#fff"/><path d="M36 44Q15 58 -52 60" fill="none" stroke="white" stroke-dasharray="6 5" stroke-width="2"/></g>'+
 '<path d="M0 0H260Q187 85 111 86Q72 155 0 139ZM1200 0H1021Q1055 59 1138 82L1200 175Z" fill="#283968"/>'+
 range(60).map(i=>'<ellipse cx="'+(i%2?1200-i*2.5:i*4)+'" cy="'+(76+45*Math.sin(i*31)-i)+'" rx="'+(28+i%3*7)+'" ry="28" fill="'+['#324b78','#243965','#22656f','#278880','#436f80'][i%5]+'"/>').join('')+
 range(15).map(i=>'<path class="petal" style="animation-delay:-'+(i*.73)+'s;animation-duration:'+(6+i%4)+'s" fill="'+(i%3?'#ffe3d6':'#ff8c97')+'" d="M'+(30+79*i)+' 0q6-12 16-9-1 11-16 9Z"/>').join('')+'</svg>'
}
const storyScenes={
 js:[
  ['Quiz day','College ki do teams hain. Sahi jawab par ek point milega.','Two teams are playing a class quiz. A correct answer earns one point.'],
  ['Choose a student','Kabir list mein doosra hai. Counting zero se shuru hoti hai.','Pick Kabir. He is the second student, so his index is 1.'],
  ['Choose Red, then Join','Red select karo. Join dabate hi JavaScript naam aur team padhegi.','Press Join. JavaScript reads the student name and the selected team.'],
  ['Kabir joined Red!','Ab Play quiz dabao. Sahi answer do aur ek point jeeto.','Play a question. Get it right to earn one point for Red.']
 ],
 jq:[
  ['Meet Alex','Alex ki profile mein course details hain. Hum unhe ek click par chhupayenge.','Alex wants to hide the course details with one click.'],
  ['Find the paragraph','jQuery ek JavaScript library hai. $("#details") se paragraph milta hai.','jQuery is a JavaScript library. $("#details") finds the paragraph.'],
  ['Make it respond','Button par click hua. Ab .toggle() details ko chhupa deta hai.','On click, .toggle() hides the paragraph. The button stays visible.'],
  ['Bring it back','Phir click karo. Wahi paragraph wapas dikhta hai. Ab khud try karo.','A second click shows the same paragraph again. Try it yourself.']
 ]
};
function poster(t){
 const quiz=t==='js';
 return '<article class="poster '+t+'">'+campus(t)+'<div class="afterglow"></div><div class="story-copy"><span class="sceneTag">'+(quiz?'CHAPTER 01   /   JAVASCRIPT':'CHAPTER 01   /   JQUERY')+'</span><h1>'+(quiz?'The College Quiz':'Meet Alex')+'</h1><p>'+(quiz?'A team quiz starts with a sign-up form. Pick a student, join a team and answer one question to score a point.':'Alex wants to hide his course details with one click. Watch how jQuery, a JavaScript library, makes the button work.')+'</p><div><button class="playFilm" data-action="film">'+ico('run',16)+(quiz?'Play with sound':'Play story')+'<small>0:16</small></button><button data-action="practice" class="skipStory">Try it now</button></div></div>'+
 '<div aria-hidden="true" class="posterArt">'+(quiz?'<i class="trophy"></i><span class="ticketName"><i class="kabir"></i>Kabir<span>Team Red</span></span>':'<div class="alexBadge"><i class="alex"></i><b>Alex</b><small>Computer Science</small><code>$("#details")</code></div>')+'</div></article>';
}
function playFilm(t){
 const quiz=t==='js',narr=storyScenes[t],film=document.createElement('dialog'),music=quiz?new Audio('assets/campus.mp3'):null;
 film.className='screening';film.setAttribute('aria-label',quiz?'College Quiz story':'Alex’s jQuery story');
 document.body.append(film);
 let time=0,stamp=performance.now(),running=true,mute=false,lang=1,frame=0,stage=-1,silent=false,closed=false;
 const length=15.64;
 film.innerHTML='<div class="filmstrip">'+campus(t)+'<div class="filmFog"></div><div class="action" aria-hidden="true"></div><div class="filmbar"><b>'+(quiz?'COLLEGE QUIZ':'STUDENT PROFILE')+'</b><span id="cinemaCount"></span><button id="subtitles">Hinglish</button><button id="skipFilm">Skip</button><button id="closeFilm" aria-label="Close story">'+ico('close')+'</button></div><div class="subtitle"><h2></h2><p></p></div></div><div class="playerbar"><button id="pauser">Pause</button><input aria-label="Story timeline" type="range" min="0" max="15.64" step=".01" value="0">'+(quiz?'<button id="sound">Mute</button>':'')+'<button id="lessonGo">Try it now</button></div>';
 film.showModal();
 const q=s=>film.querySelector(s),scene=q('.action'),btn=q('#pauser'),seek=q('input');
 function paint(){
  const num=time<3.65?0:time<7.65?1:time<11.45?2:3;
  if(num!==stage){
   stage=num;q('#cinemaCount').textContent='0'+(stage+1)+' / 04';q('.subtitle h2').textContent=narr[stage][0];q('.subtitle p').textContent=narr[stage][lang];
   film.dataset.stage=stage;
   scene.innerHTML=quiz?[
    '<div class="cupScene"><i class="trophy"></i><strong>Blue <em>vs</em> Red</strong></div>',
    '<div class="cast">'+['Asha','Kabir','Mira'].map((v,i)=>'<span><i class="'+v.toLowerCase()+'"></i>'+v+'<code>['+i+']</code></span>').join('')+'</div>',
    '<div class="signFilm"><i class="kabir"></i><b>Kabir</b><div><span>Blue</span><span>Red</span></div><strong>Join</strong><i class="pointer"></i></div>',
    '<div class="winScene"><i class="kabir"></i><strong>Kabir <small>RED TEAM</small></strong><div class="burst">+1</div></div>'
   ][stage]:
    '<div class="profileScene"><i class="alex"></i><b>Alex</b><p>Computer Science</p><strong>Show / Hide</strong>'+((stage===1||stage===2)?'<code>$("#details")'+(stage===2?'.toggle()':'')+'</code>':'')+(stage>=2?'<i class="pointer"></i>':'')+'</div>';
   if(stage===3)scene.insertAdjacentHTML('beforeend',Array.from({length:34},(_,i)=>'<i class="party" style="--left:'+((i*31)%100)+'%;--delay:-'+(i%8)*.22+'s;--c:'+['#ffcd2e','#fd5575','#abefff','#6b55fd','#6affc2'][i%5]+'"></i>').join(''));
  }
  seek.value=time;
  film.style.setProperty('--seek',Math.min(100,time/length*100)+'%');
 }
 function tick(now){
  if(closed || !running)return;
  time=music&&!silent?music.currentTime:time+Math.max(0,now-stamp)/1000;stamp=now;
  if(time>=length-.04 || music?.ended){time=length;running=false;btn.textContent='Replay';film.classList.add('ended');music?.pause()}
  paint();if(running)frame=requestAnimationFrame(tick);
 }
 function play(){
  stamp=performance.now();running=true;film.classList.remove('ended','paused');btn.textContent='Pause';
  if(music&&!silent){music.volume=.75;music.play().catch(()=>{if(!closed&&running){silent=true;q('#sound').textContent='Silent';stamp=performance.now()}})}
  cancelAnimationFrame(frame);frame=requestAnimationFrame(tick);
 }
 function end(go){
  if(closed)return;closed=true;cancelAnimationFrame(frame);music?.pause();film.close();film.remove();stopFilm=()=>{};
  if(go)practice();
 }
 stopFilm=()=>end(false);
 q('#subtitles').onclick=e=>{lang=lang===1?2:1;e.target.textContent=lang===1?'Hinglish':'English';q('.subtitle p').textContent=narr[stage][lang]};
 btn.onclick=()=>{
  if(running){running=false;music?.pause();film.classList.add('paused');cancelAnimationFrame(frame);btn.textContent='Resume'}
  else {if(time>=length-.04){time=0;stage=-1;if(music)music.currentTime=0}play()}
 };
 q('#skipFilm').onclick=q('#lessonGo').onclick=()=>end(true);q('#closeFilm').onclick=()=>end(false);film.oncancel=()=>end(false);
 seek.oninput=()=>{time=+seek.value;if(music)music.currentTime=time;stamp=performance.now();paint();film.classList.remove('ended');if(!running)btn.textContent='Resume'};
 if(music)q('#sound').onclick=e=>{mute=!mute;music.muted=mute;e.target.textContent=mute?'Unmute':'Mute'};
 paint();play();
}

const CHAPTERS={
 js:[
  ['JavaScript', 'start', [['The College Quiz','start basics']]],
  ['DOM tree','tree',[['The page tree','tree nodes shadow virtual']]],
  ['Selectors','id',[['Direct lookups','id class tag name namespace'],['CSS queries','first all live missing'],['Patterns and attributes','basic groups attributes words'],['Relationships','child siblings closest scope'],['Conditions and forms','logic position checked form']]],
  ['Events','join',[['Making changes','join style create test']]],
  ['ES2026','modern',[['1  Registration and queues','modern map iterator async'],['2  Ticket data','json bytes'],['3  Errors and scores','error sum seats']]]
 ],
 jq:[
  ['What is jQuery?','start',[['Introduction','start plan library syntax ready']]],
  ['Selectors','rules',[['Find an element','rules tag id class groups contains'],['Position and structure','filters relations traversal legacy']]],
  ['Forms','forms',[['Read the current state','forms prop']]],
  ['Profile card','profile',[['The profile','profile build effects'],['Working with content','text ajax'],['Practice','recap challenge']]]
 ]
};
const teaser={
 'js/id':'getElementById("title")','js/class':'getElementsByClassName("player")','js/tag':'getElementsByTagName("li")','js/name':'getElementsByName("team")','js/namespace':'getElementsByTagNameNS(ns, "li")','js/first':'querySelector(".player")','js/all':'querySelectorAll(".player")','js/live':'Live vs static','js/missing':'null vs an empty list','js/basic':'#title   .player   li   *','js/groups':'li.player, .guest','js/attributes':'[value^="B"]','js/words':'[class~="player"]','js/child':'#quiz li   vs   #quiz > li','js/siblings':'li + li   vs   li ~ li','js/closest':'matches()   /   closest()','js/scope':':scope > .player','js/logic':':not()  :is()  :has()','js/position':':nth-child()  :nth-of-type()','js/checked':'input:checked','js/form':'form.elements.namedItem("team")',
 'jq/rules':'$(selector)','jq/tag':'$("p")','jq/id':'$("#title")','jq/class':'$(".info")','jq/groups':'$("main *")   /   $("h1, p")','jq/contains':"p:contains('Hello')",'jq/relations':'space   >   +   ~','jq/traversal':'.find()   /   .children()','jq/filters':'.first()   .eq()   .even()','jq/legacy':':eq(1)   :last   :odd','jq/forms':':input   :checked   :selected','jq/prop':'.attr()   /   .prop()'
};
const outcomes={'js/id':'One heading • exact ID','js/class':'Two players • Asha and Kabir','js/tag':'All three students, including Mira','js/name':'Two radios • Blue and Red','js/namespace':'Three li elements in the HTML namespace','js/first':'One match • Asha','js/all':'All matches • Asha and Kabir','js/live':'After Dev joins, the counts are 3 and 2','js/missing':'A failed lookup and a safe recovery','js/basic':'ID, class, tag and any element','js/groups':'Combine conditions and alternatives','js/attributes':'Prefix, suffix and substring','js/words':'Whole class words and language tags','js/child':'Any descendant vs a direct child','js/siblings':'Next sibling vs later siblings','js/closest':'Test this node or look up the tree','js/scope':'Only direct players in this list','js/logic':'Exclude, combine and test descendants','js/position':'Count children or count a single tag','js/checked':'Which team is checked?','js/form':'Read a named radio group'};
function book(l){
 const sections=CHAPTERS[l.track];
 return sections.findIndex(arr=>arr[2].some(group=>group[1].split(' ').includes(l.id)));
}
function chapterBar(l){
 const idx=book(l);
 return '<div class="chapterNav"><div class="chapterIn"><nav aria-label="Chapters">'+CHAPTERS[l.track].map(([name,id],i)=>'<a href="#'+l.track+'/'+id+'" '+(i===idx?'aria-current="page"':'')+'><i>'+two(i+1)+'</i>'+name+'</a>').join('')+'</nav><button class="slidePick" data-action="slides" title="Jump to a presentation slide">'+ico('screen',16)+' Slide '+two(l.slide)+ico('down',14)+'</button></div></div>'
}
function index(t){
 return '<div class="toc">'+CHAPTERS[t].map(([name,id],i)=>'<a href="#'+t+'/'+id+'"><span>'+two(i+1)+'</span>'+name+'</a>').join('')+'</div>'
}
function chapterEnd(l){
 const i=book(l),chap=CHAPTERS[l.track];
 return '<div class="lessonNav">'+(i?'<a href="#'+l.track+'/'+chap[i-1][1]+'"><small>Previous chapter</small>'+chap[i-1][0]+'</a>':'<a href="#home"><small>Back</small>Home</a>')+(i+1===chap.length?'<a href="#home"><small>Finish</small>Both playgrounds</a>':'<a href="#'+l.track+'/'+chap[i+1][1]+'"><small>Next chapter</small>'+chap[i+1][0]+'</a>')+'</div>';
}
function rowList(l){
 return CHAPTERS[l.track][book(l)][2].map(([name,ids])=>{
  return '<div class="topicGroup"><b>'+esc(name)+'</b>'+ids.split(' ').map(id=>{
   const x=byId(l.track,id),k=l.track+'/'+id;
   return '<a href="'+url(x)+'" '+(id===l.id?'aria-current="true"':'')+'><div><strong>'+esc(teaser[k]||x.title)+'</strong><small>'+esc(outcomes[k]||x.title!==teaser[k]&&teaser[k]&&x.title||x.desc.split('. ')[0].slice(0,90))+'</small></div>'+ico(id===l.id?'check':'run',15)+'</a>'
  }).join('')+'</div>'
 }).join('')
}
function practice(){
 const target=sel('#workbench');if(target)target.scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'})
}
function mapHTML(){
 return '<div class="branch"><div class="mapLabel"><b>LIVE DOM</b><button class="mapPlay">'+ico('run',12)+' Trace</button></div><div class="diagram">'+
 '<button class="rootNode" data-path="root"><i>main</i>#quiz</button><div class="trunk"></div><button class="branchNode" data-path="list"><i>ul</i>#list</button><div class="canopy"></div><div class="leaves"></div></div>'+
 '<div class="mapResult" aria-live="polite"><code>list.children</code><span>Pick a name to see its index.</span></div></div>';
}
let twin=null,focusTab='',phaseTimer=null,animTimer=null;
function attachStudio(o,l){
 const section=sel('#workbench'),src=o.root.querySelector('.source'),tabs=src.querySelector('.tabs');
 const isProfile=l.track==="jq"&&["start","profile","build"].includes(l.id);
 const isTree=!!l.quiz, mode=book(l),isGrid=(l.track==='js'?[2,4]:[1,3]).includes(mode);
 const sub=document.createElement('div');sub.className='studioAux';sub.hidden=true;
 sub.innerHTML=(isTree?mapHTML():isProfile?profileSteps():'')+'<div class="methods">'+rowList(l)+'</div>';
 src.insertBefore(sub,src.querySelector('.pad'));
 const mt=document.createElement('button');mt.className='chooseMethod';mt.innerHTML=ico('book',14)+'<span>'+(isGrid?(l.track==='js'&&mode===4?'Features':'Examples'):'Topics')+'</span>';mt.setAttribute('aria-label','Chapter examples');
 tabs.prepend(mt);
 if(isProfile)tabs.insertAdjacentHTML('afterbegin','<button class="mapBtn">Flow</button>');
 if(isTree)tabs.insertAdjacentHTML('afterbegin','<button class="mapBtn">Tree</button>');
 const map=src.querySelector('.mapBtn'),panel=sub.querySelector('.methods'),pad=src.querySelector('.pad'),copy=src.querySelector('.tabcopy');
 function open(which){
  const both=which==='tree' || which==='topics';
  if(both&&which==='tree'&&!map)return open('js');
  focusTab=which;sub.hidden=!both;pad.hidden=both;copy.hidden=both;
  if(!both)o.open(which);
  else tabs.querySelectorAll('[data-file]').forEach(b=>b.setAttribute('aria-pressed','false'));
  mt.setAttribute('aria-pressed',String(which==='topics'));
  map?.setAttribute('aria-pressed',String(which==='tree'));
  if(map)sub.querySelector('.branch,.profileSteps').hidden=which!=='tree';
  panel.hidden=which!=='topics';
  if(which==='topics'){
   const here=panel.querySelector('[aria-current]');
   if(here)panel.scrollTop=here.offsetTop<155?0:Math.max(0,here.offsetTop-79);
  }
 }
 o.show=open;
 tabs.querySelectorAll('[data-file]').forEach(b=>b.onclick=()=>{sub.hidden=true;pad.hidden=false;copy.hidden=false;focusTab=b.dataset.file;mt.setAttribute('aria-pressed','false');map?.setAttribute('aria-pressed','false')});
 mt.onclick=()=>open('topics');if(map)map.onclick=()=>open('tree');
 const def=isGrid?'topics':(l.track==='js'&&l.id==='tree'||l.id==='start')?'tree':'js';
 o.root.querySelector('[data-do=reset]').addEventListener('click',()=>queueMicrotask(()=>open(def)));
 open(def);
 all('.quickpick a').forEach(x=>x.onclick=()=>{if(x.hash===location.hash)practice()});
 const current=sel('.chapterIn [aria-current]');if(current)current.parentElement.scrollLeft=current.offsetLeft-(current.parentElement.offsetWidth-current.offsetWidth)/2;
 if(isTree)linkMap(o,sub,l);
 if(isProfile)linkProfile(o,sub);
}
function linkMap(o,sub,l){
 const branch=sub.querySelector('.branch'),leaves=branch.querySelector('.leaves'),canopy=branch.querySelector('.canopy'),r=branch.querySelector('.mapResult');
 let prior='',latest,timeout=0;
 const caption=(key,text)=>{r.querySelector('code').textContent=key;r.querySelector('span').textContent=text};
 const send=(action,idx)=>o.frame?.contentWindow?.postMessage({channel:o.token,action,idx},'*');
 const show=(i)=>{
  const qty=latest?.names?.length||0;
  const person=latest?.names?.[i];
  if(person)caption('list.children['+i+']',person+' · child '+(i+1)+' of '+qty);
  else caption('list.children.length = '+qty,'Pick a name on either side.');
 };
 o.onQuiz=data=>{
  latest=data;
  const names=data.names;
  if(!Array.isArray(names))return;
  if(prior!==JSON.stringify(names)){
   prior=JSON.stringify(names);
   const cols=names.length;
   leaves.style.setProperty('--n',cols);
   leaves.innerHTML=names.map((name,i)=>'<button class="leaf" data-child="'+i+'" aria-label="Select '+esc(name)+' in the tree"><small>li '+(data.kinds[i]==='guest'?'.guest':data.kinds[i]==='player'?'.player':'')+'</small><span>'+esc(name)+'</span><em>['+i+']</em></button>').join('');
   canopy.innerHTML='<svg viewBox="0 0 1000 66" preserveAspectRatio="none" aria-hidden="true">'+names.map((_,i)=>{
    const x=(i+.5)*1000/cols;
    return '<path vector-effect="non-scaling-stroke" d="M500 0 C500 42 '+x+' 24 '+x+' 66" pathLength="1"/>'
   }).join('')+'</svg>';
   leaves.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>send('pick',i));
  }
  const i=data.index;
  leaves.querySelectorAll('.leaf').forEach((el,n)=>{el.setAttribute('aria-pressed',String(n===i));el.classList.toggle('matched',data.highlights.includes(n))});
  canopy.querySelectorAll('path').forEach((p,n)=>{
   p.classList.toggle('on',n===i);if(i===n&&!reduced())p.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:510});
  });
  branch.classList.toggle('linked',i>=0);show(i);
  if(i>=0&&l.id==='tree'){
   const b=sel('.token:last-of-type')||all('.token').at(-1);
   if(b){b.textContent='children['+i+']';l.parts[3][1]=names[i]+' is child '+(i+1)+'. JavaScript counts from zero, so its index is '+i+'.';b.click()}
  }
  if(i<0&&l.id==='tree'){all('.token')[3].textContent='children';l.parts[3][1]='Pick a student to see their index in the list.'}
  if(sel('#tree')&&data.team)sel('#tree').dataset.selected=data.team;
  if(l.quiz)all('#tree [data-node]').forEach(b=>{const nm=b.querySelector('small')?.textContent;b.classList.toggle('picked',!!nm&&nm===names[i])});
 };
 function routeStep(n){
  branch.dataset.step=n;
  if(n===0)caption('document','The entire page belongs to this document.');
  if(n===1)caption('main#quiz','The main element holds the registration form.');
  if(n===2)caption('ul#list','This list is the parent of the student rows.');
  if(n===3)show(latest?.index??-1);
 }
 o.step=routeStep;
 branch.querySelector('[data-path=root]').onclick=()=>{routeStep(1);send('focus','quiz')};
 branch.querySelector('[data-path=list]').onclick=()=>{routeStep(2);send('focus','list')};
 branch.querySelector('.mapPlay').onclick=()=>{
   clearInterval(phaseTimer);let i=0;routeStep(i);
   phaseTimer=setInterval(()=>{routeStep(++i);if(i>=3){clearInterval(phaseTimer);if(latest?.index>=0)send('focus','selected')}},950);
 };
}
function startQuizBridge(token,old){
 function capture(){
  const list=document.getElementById("list"),msg=document.getElementById("msg");
  if (!list || !msg)return;
  const rows=Array.from(list.children).slice(0,24);
  const info={names:rows.map(row=>row.textContent.trim().slice(0,45)),kinds:rows.map(r=>r.matches('.player')?'player':r.matches('.guest')?'guest':'student'),index:rows.findIndex(row=>row.getAttribute('aria-pressed')==='true'),team:document.querySelector('input[name="team"]:checked')?.value||'',state:msg.dataset.state||'',highlights:rows.map((row,i)=>row.classList.contains("hit")?i:-1).filter(i=>i>=0)};
  parent.postMessage({sl:token,kind:'quiz',info},'*');
 }
 document.addEventListener('DOMContentLoaded',()=>{
   const roster=document.getElementById("list"),msg=document.getElementById("msg");
   if(!roster||!msg)return;
   if(old&&old.index>=0){
    const row=roster.children[old.index];
    if(row?.textContent.trim()===old.names[old.index])row.click();
   }
   function events(){queueMicrotask(capture)}
   ['change','click'].forEach(k=>document.addEventListener(k,events));
   new MutationObserver(events).observe(roster,{childList:true,subtree:true});
   capture();
   addEventListener("message",e=>{
    if(e.source!==parent||e.data?.channel!==token)return;
    const n=e.data.idx;
    const round=document.querySelector('#round');
    if(round)round.querySelector('button:last-child')?.click();
    if(e.data.action==='pick'&&Number.isInteger(n))roster.children[n]?.click();
    if(e.data.action==='focus'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const el=n==='selected'?roster.querySelector('[aria-pressed=true]'):document.getElementById(n);
     el?.animate([{outline:'3px solid #5951ed'},{outline:'3px solid transparent'}],{duration:1100})
    }
   });
 });
 if(old?.team)for(const t of document.getElementsByName("team"))t.checked=t.value===old.team;
}
function chapterTools(l){
 const c=CHAPTERS[l.track][book(l)],idx=book(l);
 const compact=l.track==='js'?[0,1,3].includes(idx):[0,2].includes(idx);
 if(!compact)return '<div class="topicNote">'+ico('book',16)+'<span>Choose an example from the list. Open JavaScript to change the code.</span></div>';
 return '<nav class="quickpick" aria-label="Chapter examples">'+c[2].flatMap(x=>x[1].split(' ')).map(k=>{const item=byId(l.track,k);return '<a href="'+url(item)+'" '+(k===l.id?'aria-current="true"':'')+'>'+esc(({tree:'DOM tree',nodes:'Core, HTML & XML',virtual:'Virtual DOM',shadow:'Shadow DOM',start:'Try it',syntax:'Events',plan:'Select & act',library:'The library',ready:'Setup',basics:'JavaScript basics',join:'Join',style:'Classes',create:'Add / remove',test:'Predict',forms:'States',prop:'Properties'})[k]||item.title)+'</a>'}).join('')+'</nav>';
}
function updateFlow(){
 const top=sel('.chapterNav');
 if(top){
  const height=document.documentElement.scrollHeight-innerHeight;
  top.style.setProperty('--read',Math.min(100,Math.max(0,100*scrollY/Math.max(height,1)))+'%');
  const img=sel('.poster>.campus');
  if(img&&!reduced())img.style.translate='0 '+Math.min(50,scrollY*.13)+'px';
 }
}
addEventListener('scroll',updateFlow,{passive:true});



function profileBridge(token){
  const get=id=>document.getElementById(id);
  function report(fired){
    const p=get('details');
    const status=p?!!(p.offsetWidth||p.offsetHeight||p.getClientRects().length):null;
    parent.postMessage({sl:token,kind:'profile',status,fired},'*');
  }
  addEventListener('message',e=>{
    if(e.source!==parent||e.data?.channel!==token)return;
    if(e.data.action==='press')get('show')?.click();
    if(e.data.action==='point'){
      const target=get(e.data.where==='show'?'show':'details');
      if(target&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
        target.animate([{boxShadow:'0 0 0 0 #e7ac2f'},{boxShadow:'0 0 0 5px #ffc234',offset:.3},{boxShadow:'0 0 0 0 transparent'}],{duration:1050});
    }
  });
  document.addEventListener('click',e=>{if(e.target.closest('#show'))setTimeout(()=>report(true),0)},true);
  addEventListener('load',()=>setTimeout(()=>report(false),25));
}
function profileSteps(){
  const actions=[['$("#show").on("click", …)','Listen for a button click.'],['$("#details")','Find the paragraph with this ID.'],['.toggle()','Switch between visible and hidden.']];
  return '<div class="profileSteps"><div class="stepsTop"><span>FOLLOW THE CLICK</span><strong>Ready</strong></div><div class="trail">'+actions.map(([a,b],i)=>'<button data-action-step="'+i+'"><em>0'+(i+1)+'</em><span><code>'+esc(a)+'</code><small>'+esc(b)+'</small></span></button>').join('')+'</div><div class="showSteps"><span aria-live="polite">Try the button in Output.</span><button>Try click</button></div></div>';
}
function linkProfile(o,pane){
  const rows=[...pane.querySelectorAll('.trail button')];
  const state=pane.querySelector('.stepsTop strong'),note=pane.querySelector('.showSteps span');
  const post=(action,where)=>o.frame?.contentWindow?.postMessage({channel:o.token,action,where},'*');
  let timers=[],last=null;
  function clear(){timers.forEach(clearTimeout);timers=[];rows.forEach(b=>b.classList.remove('active','lit'))}
  function point(i){
    rows.forEach((b,k)=>{b.classList.toggle('active',k===i);b.classList.toggle('lit',k<i)});
  }
  function press(){post('press')}
  rows.forEach((b,i)=>b.onclick=()=>{
    if(i===2)return press();
    clear();point(i);post('point',i?'details':'show');
    note.textContent=!i?'The button receives the event.':last?'This is the target paragraph.':'It stays in the DOM while hidden.';
  });
  pane.querySelector('.showSteps button').onclick=press;
  o.profile=(status,fired)=>{
    clear();const previous=last;last=status;
    state.textContent=status===null?'No match':status?'Visible':'Hidden';
    state.classList.toggle('off',!status);
    if(!fired){note.textContent='Click Show / Hide Details in Output.';return}
    note.textContent=status===null?'Check the ID in HTML.':status===previous?'Visibility stayed the same.':status?'Same paragraph, visible again.':'Hidden, still in the DOM.';
    if(reduced()){point(2);return}
    point(0);timers=[setTimeout(()=>point(1),260),setTimeout(()=>point(2),520)];
  };
}

