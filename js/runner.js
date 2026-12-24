/* ScriptLab. The parent never evaluates the text in the editor. */
const esc = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const supported = key => ({
 has:globalThis.CSS?.supports?.('selector(:has(*))'),
 map:Map.prototype.getOrInsert,iter:globalThis.Iterator?.concat,
 async:Array.fromAsync,json:JSON.parse('1',(_,v,c)=>c?.source),bytes:Uint8Array.fromHex&&Uint8Array.prototype.toBase64,
 error:Error.isError,sum:Math.sumPrecise
})[key];
const editorList=new Map();
let serial=0;
function bridge(token) {
 let count=0;
 const send=(type,...values)=>{
   if(++count>150) return;
   const strings=values.map(v=>{
    if (v instanceof Error) return v.name+' · '+v.message;
    if (v instanceof Element) return v.outerHTML;
    if (typeof v==='object'&&v!==null) try {return JSON.stringify(v,(_,x)=>typeof x==='bigint'?x+'n':x)}catch{}
    return String(v);
   });
   parent.postMessage({sl:token,type,text:strings.join(' ').slice(0,2500)},'*');
 };
 for(const level of ['log','warn','info','error','table','debug']) console[level]=(...v)=>send(level,...v);
 addEventListener('error',e=>send('error',e.message||'A resource could not be loaded.'));
 addEventListener('unhandledrejection',e=>send('error',e.reason));
 window.alert=(v)=>send('log',v);
 addEventListener('DOMContentLoaded',()=>{
  const ids=[...document.querySelectorAll('[id]')].map(el=>el.id);
  if(new Set(ids).size!==ids.length)send('warn','HTML · Each id should be unique.');
  const style=document.querySelector('#lesson-style');
  if(style?.textContent.trim()&&!style.sheet?.cssRules.length)send('warn','CSS · No rules were parsed. Check the braces.');
  send('ready');
 });
}
function pageCode({html,css,js},jq,token,picked){
 const tag=(s,attr='')=>'<script'+attr+'>'+s.replace(/<\/script/gi,'<\\/script')+'<\/script>';
 const policy='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data: blob:; connect-src blob: data:; base-uri \'none\'; form-action \'none\';">';
 return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>ScriptLab example</title>\n'+
 (token?policy+'\n'+tag('('+bridge.toString()+')('+JSON.stringify(token)+')')+'\n':'')+
 '<style id="lesson-style">\n'+css.replace(/<\/style/gi,'<\\/style')+'\n</style>\n'+
 (jq?tag(window.JQ_CODE)+'\n':'')+'</head>\n<body>\n'+html+'\n'+(token&&jq&&html.includes('id="show"')?tag('('+profileBridge.toString()+')('+JSON.stringify(token)+')'):'')+(token&&html.includes('id="quiz"')?tag('('+startQuizBridge.toString()+')('+JSON.stringify(token)+','+JSON.stringify(picked||null)+')'):'')+tag('\n'+js+'\n',' type="module"')+'\n</body>\n</html>';
}
function saveFile(filename,text,type='text/html'){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));a.download=filename;
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
}
async function copyString(str,msg='Copied'){
 try {await navigator.clipboard.writeText(str);toast(msg);return} catch{}
 const tmp=document.createElement('textarea');tmp.value=str;
 tmp.style.cssText='position:fixed;top:0;left:0;width:2px;height:2px;opacity:.01';
 const doc=document.getElementById('dialog');
 (doc.open?doc:document.body).append(tmp);tmp.focus();tmp.select();
 let done=false;try{done=document.execCommand('copy')}catch{}
 tmp.remove();if(done)toast(msg);else {showBox('Copy this code','<p>Press Ctrl or ⌘ and C to copy.</p><textarea class="manual">'+esc(str)+'</textarea>');doc.querySelector('.manual').select()}
}
function colorize(text,mode){
 const re=mode==='html'?/(<!--[\s\S]*?-->|"[^"]*"|'[^']*'|<\/?[\w-]+|\/?>|[\w-]+(?==))/g:mode==='css'?/(\/\*[\s\S]*?\*\/|#[0-9a-fA-F]{3,8}\b|[.#]?[\w-]+(?=\s*[{,:])|\b\d+(?:px|em|rem|%)?)/g:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\x60[^\x60]*\x60|\b(?:for|function|async|await|new|const|let|var|yield|return|of|in|if|else|true|false|null|undefined|throw|try|catch|class)\b|=>|\b\d+(?:\.\d+)?\b|[$\w]+(?=\s*\()|\b(?:document|console|window|Math|JSON|Array|Iterator|Uint8Array|Map|Error)\b)/g;
 let out='',end=0;
 for(const m of text.matchAll(re)){
  const v=m[0], c=/^(\/\/|\/\*|<!)/.test(v)?'cm':/^["'\x60]/.test(v)?'str':/^[\d#]/.test(v)?'num':mode==='html'?(v.startsWith('<')||v.endsWith('>')?'kw':'fn'):mode==='css'||/^\s*\(/.test(text.slice(m.index+v.length))?'fn':'kw';
  out+=esc(text.slice(end,m.index))+'<span class="'+c+'">'+esc(v)+'</span>';end=m.index+v.length;
 }
 return out+esc(text.slice(end));
}
function editor(n){
 return '<div class="lab" id="e'+n+'">'+
 '<div class="source"><div class="tabs">'+[['html','HTML'],['css','CSS'],['js','JavaScript']].map(([id,name])=>'<button data-file="'+id+'">'+name+'</button>').join('')+
 '<button class="ic tabcopy" data-do="copy" title="Copy current tab" aria-label="Copy current tab">'+ico('copy',17)+'</button></div>'+
 '<div class="pad"><pre class="nums" aria-hidden="true"></pre><pre class="highlight" aria-hidden="true"></pre><textarea spellcheck="false" wrap="off" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Code editor"></textarea></div>'+
 '<div class="bar"><button data-do="reset" title="Restore all three original files">'+ico('reset',16)+' Reset</button><button class="ic" data-do="save" aria-label="Download complete HTML" title="Save complete HTML">'+ico('save',17)+'</button><button class="allcopy" data-do="all">'+ico('copy',15)+' Copy all</button><button class="run" data-do="run" title="Run code (Ctrl or Command + Enter)">'+ico('run',15)+' Run</button></div></div>'+
 '<div class="view"><div class="viewtop"><b>'+ico('screen',18)+' Output</b><span class="status">Loading</span></div><div class="viewport"></div><div class="console"><div class="ct"><b>Console</b><button data-do="clear">Clear</button></div><div class="logs" role="log"></div></div></div></div>';
}
function mount(n,l,autoplay=true) {
 const root=document.getElementById('e'+n), q=s=>root.querySelector(s),ta=q('textarea'),logs=q('.logs'),status=q('.status');
 const using=!!(l.requires&&!supported(l.requires)&&l.alt);
 const obj={root,l,n,frame:null,files:{},using,mode:'js',token:null,failed:false};
 editorList.set(n,obj);if(l.quiz)root.classList.add('quizLab');if(l.track==='jq')root.classList.add('jqueryLab');
 
 let tail='',focusOnly=true;
 const fold=document.createElement('div');
 fold.className='fold';fold.hidden=true;
 if(l.quiz)q('.pad').append(fold);
 function cut(){
   const code=obj.files.js;
   let idx=code.indexOf('\n\nconst register = setupQuiz()');
   if(idx<0)idx=code.indexOf('\n\n// Shared quiz controls.');
   tail=l.quiz&&idx>0?code.slice(idx):'';
   focusOnly=!!tail;
 }
 function displaySource(){
   const source=obj.files[obj.mode];
   const inJS=obj.mode==='js'&&tail;
   fold.hidden=!inJS;
   if(inJS){
    fold.innerHTML='<span>'+(focusOnly?'Quiz controls included':'Complete JavaScript')+'</span><button type="button">'+(focusOnly?'Show full code':'Focus on example')+'</button>';
    fold.querySelector('button').onclick=()=>{
     if(!focusOnly&&!obj.files.js.endsWith(tail)) {
      toast('The shared controls were edited. Reset to restore the shorter view.');return;
     }
     focusOnly=!focusOnly;open('js');ta.scrollTop=0;ta.scrollLeft=0;sync();
    };
   }
   return inJS&&focusOnly?source.slice(0,-tail.length):source;
 }


 function init(){obj.picked=null;
   obj.files={html:l.html,css:l.css,js:obj.using?l.alt:l.js};
   cut();obj.scroll={};open('js',true);
 }
 function highlight(){
  q('.highlight').innerHTML=colorize(ta.value,obj.mode)+'\n';
  q('.nums').textContent=ta.value.split('\n').map((_,i)=>i+1).join('\n');
  sync();
 }
 function sync(){q('.nums').scrollTop=ta.scrollTop;q('.highlight').scrollTop=ta.scrollTop;q('.highlight').scrollLeft=ta.scrollLeft}
 function open(which,fresh=false){
  if(!fresh)obj.scroll[obj.mode]=[ta.scrollTop,ta.scrollLeft];
  obj.mode=which;ta.value=displaySource();ta.setAttribute('aria-label',which+' editor for '+l.title);
  root.querySelectorAll('[data-file]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.file===which)));
  highlight();[ta.scrollTop,ta.scrollLeft]=obj.scroll[which]||[0,0];sync();
 }
 function state(s,cl=''){status.className='status '+cl;status.textContent=s}
 function log(type,text){
  if(type==='ready'){obj.ready=true;if(!obj.failed&&!obj.dirty)state('Live','ok');return}
  if(!['warn','error','log','info','table','debug'].includes(type))return;
  if(type==='error'){if(obj.show)obj.show('js');obj.failed=true;state('Error','bad')}
  const el=document.createElement('div');el.textContent=text;el.className='log '+type;logs.append(el);logs.scrollTop=logs.scrollHeight;
 }
 function run(){
  obj.failed=obj.dirty=obj.ready=false;state('Running');obj.token='lesson-'+(++serial);logs.replaceChildren();
  const f=document.createElement('iframe');f.setAttribute('sandbox','allow-scripts');f.title=l.title+' live preview';f.referrerPolicy='no-referrer';
  f.srcdoc=pageCode(obj.files,l.track==='jq',obj.token,obj.picked);
  q('.viewport').replaceChildren(f);obj.frame=f;
  obj.original=obj.files.js;setTimeout(()=>{if(f===obj.frame&&!obj.ready&&!obj.failed)state('Check HTML','bad')},4000);
 }
 obj.log=log;obj.run=run;obj.open=open;obj.reset=()=>{init();run()};
 function edit(){
  obj.files[obj.mode]=ta.value+(focusOnly&&obj.mode==='js'?tail:'');obj.dirty=true;highlight();state('Edited · Run','dirty');
 }
 ta.addEventListener('input',edit);ta.addEventListener('scroll',sync);
 ta.addEventListener('keydown',ev=>{
  if((ev.ctrlKey||ev.metaKey)&&ev.key==='Enter'){ev.preventDefault();run()}
 });
 root.addEventListener('click',ev=>{
  const btn=ev.target.closest('button');if(!btn)return;
  if(btn.dataset.file){open(btn.dataset.file);return}
  const html=()=>pageCode(obj.files,l.track==='jq');
  switch(btn.dataset.do){
   case 'run':run();break;
   case 'reset':obj.reset();toast('Starter files restored');break;
   case 'save':saveFile(l.track+'-'+l.id+'.html',html());break;
   case 'clear':logs.replaceChildren();break;
   case 'copy':copyString(ta.value,'Visible code copied');break;
   case 'all':copyString(html(),'Complete HTML copied');break;
  }
 });
 init();if(autoplay)run();return obj;
}
addEventListener('message',e=>{
 for(const item of editorList.values()){
  if(!item.frame||e.source!==item.frame.contentWindow||e.data?.sl!==item.token)continue;
  if(e.data.kind==='profile')item.profile?.(e.data.status,e.data.fired);
  if(e.data.kind==='quiz'&&Array.isArray(e.data.info?.names)){
   item.picked=e.data.info;if(item.onQuiz)item.onQuiz(item.picked);
  }
  if(typeof e.data.text==='string'&&item.root.querySelector('.logs').childElementCount<160)item.log(e.data.type,e.data.text.slice(0,2500));
 }
});

