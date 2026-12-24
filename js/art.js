/* Inline illustrations keep both learning tracks available offline. */
const icons={
 code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
 moon:'<path d="M20.8 14.1A9 9 0 0 1 9.9 3.2 9 9 0 1 0 20.8 14Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 5l-1.5 1.5M5 19l1.5-1.5M19 19l-1.5-1.5"/>',
 compare:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M12 4v16M5.5 9h3M5.5 12h2m8-3h2m-2 3h3"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15.5 4.5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 run:'<path d="M6 4a1 1 0 0 1 1.5-.8l13 8a1 1 0 0 1 0 1.6l-13 8A1 1 0 0 1 6 20Z" fill="currentColor" stroke="none"/>',
 reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',
 check:'<path d="m4 13 5 5L20 6"/>',
 screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4m-5 0h10"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>', menu:'<path d="M3 6h18M3 12h18M3 18h13"/>',
 book:'<path d="M12 6v15C9 18 5 18 2 19V4c4-1 7-1 10 2 3-3 6-3 10-2v15c-4-1-7-1-10 2"/>',
 lab:'<path d="M9 3h6M10 3v7l-6 9a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2l-6-9V3M8 14h8"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 edit:'<path d="m15 5 4 4m-2-6 4 4L8 20l-5 1 1-5z"/>', light:'<path d="M8 16c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8Zm1 4h6"/>',
 pause:'<path d="M7 4v16M17 4v16" stroke-width="4"/>',
 home:'<path d="M3 11 12 3l9 8v9H3zM10 20v-7h4v7"/>',
 full:'<path d="M9 3H3v6M15 3h6v6M3 15v6h6M21 15v6h-6"/>',
 dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 question:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2.3C12.5 12.5 12 12 12 14m0 3h.01"/>'
};
function ico(name,size=19){return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'}
function brand(){return '<a class="logo" aria-label="ScriptLab home" href="#home"><img src="assets/icon.svg" alt="" width="36" height="36">Script<span>Lab</span></a>'}
function spark(x,y,r,c,d){return '<path class="spark" style="animation-delay:'+d+'s;transform-origin:'+x+'px '+y+'px" d="M'+x+' '+(y-r)+'q2 '+(r-2)+' '+r+' '+r+'Q'+(x+2)+' '+(y+2)+' '+x+' '+(y+r)+'Q'+(x-2)+' '+(y+2)+' '+(x-r)+' '+y+'Q'+(x-2)+' '+(y-2)+' '+x+' '+(y-r)+'" fill="'+c+'"/>'}
function objectArt(type){
 let k=type==='js';
 const bg=k?'#f8aa00':'#09249b';
 const key='<path d="M83 75Q84 55 105 54L236 54Q255 54 261 70L287 111L282 246Q281 264 261 269L90 268Q69 267 65 246L66 115Z" fill="url(#keySide)" stroke="#141520" stroke-width="2"/>'+
 '<path d="M253 68 285 111 283 240Q282 258 266 262L253 209Z" fill="#13141f" opacity=".75"/>'+
 '<rect x="72" y="45" width="195" height="191" rx="30" fill="#151525" stroke="#5e5d63" stroke-width="2"/>'+
 '<rect x="74" y="42" width="191" height="187" rx="28" fill="url(#blackface)" stroke="url(#rim)" stroke-width="4"/>'+
 '<rect x="83" y="51" width="173" height="168" rx="21" fill="url(#keyIn)" stroke="#18181d" stroke-width="1.5"/>'+
 '<path d="M89 95V75Q89 57 109 57H230" stroke="white" stroke-width="1.5" opacity=".2" fill="none"/>'+
 '<text fill="#06070c" text-anchor="end" x="241" y="202" font-family="Space, Arial" font-weight="700" font-size="98" letter-spacing="-8">JS</text>'+
 '<text fill="url(#keyText)" text-anchor="end" x="241" y="199" font-family="Space, Arial" font-weight="700" font-size="98" letter-spacing="-8">JS</text>';
 const waves=['M51 79C1 144 22 233 116 268C207 301 290 265 316 191C286 223 227 246 161 229C85 209 38 148 51 79Z','M125 41C76 79 85 150 146 183C204 215 271 203 300 158C264 175 224 174 187 153C140 126 116 85 125 41Z','M196 22C166 48 176 93 215 114C245 131 278 126 294 106C275 110 257 104 242 94C217 79 203 55 196 22Z'];
 let waveArt=waves.map((p,i)=>'<g class="wave w'+i+'"><path d="'+p+'" fill="#0d2a9c" transform="translate(-8,21)" opacity=".42"/>'+Array.from({length:12},(_,i)=>'<path d="'+p+'" fill="url(#wside)" transform="translate('+((i-12)*.46)+' '+(12-i)+')"/>').join('')+'<path d="'+p+'" fill="url(#wtop)" stroke="#f9ffff" stroke-width="1.8"/></g>').join('');
 return '<div class="art '+type+'-art" aria-hidden="true"><svg class="sculpture" viewBox="0 0 350 342" fill="none">'+
 '<defs><linearGradient id="'+type+'sh"><stop stop-color="'+bg+'" stop-opacity=".05"/><stop offset=".52" stop-color="#061428" stop-opacity=".45"/><stop offset="1" stop-color="'+bg+'" stop-opacity=".08"/></linearGradient><filter id="'+type+'blur" x="-80%" y="-200%" width="260%" height="500%"><feGaussianBlur stdDeviation="12"/></filter>'+
 (k?'<linearGradient id="keySide"><stop stop-color="#131318"/><stop offset=".08" stop-color="#535260"/><stop offset=".16" stop-color="#272634"/><stop offset=".8" stop-color="#0d0b19"/><stop offset=".93" stop-color="#403d49"/><stop offset="1" stop-color="#13111c"/></linearGradient><linearGradient id="blackface" x2=".35" y2="1"><stop stop-color="#6c6b76"/><stop offset=".44" stop-color="#3e3c46"/><stop offset="1" stop-color="#20212d"/></linearGradient><linearGradient id="rim" x2=".8" y2="1"><stop stop-color="#aaa9b0"/><stop offset=".48" stop-color="#4d4c58"/><stop offset="1" stop-color="#0f0f1c"/></linearGradient><linearGradient id="keyIn" x2="1" y2=".65"><stop stop-color="#484852"/><stop offset=".6" stop-color="#262633"/><stop offset="1" stop-color="#171625"/></linearGradient><linearGradient id="keyText" x2=".2" y2="1"><stop stop-color="#fff792"/><stop offset="1" stop-color="#ffdd27"/></linearGradient>':
 '<linearGradient id="wtop" x1="0" y1=".15" x2=".48" y2=".9"><stop stop-color="#bbeaff"/><stop offset=".22" stop-color="#fff"/><stop offset=".56" stop-color="#f9fdff"/><stop offset=".88" stop-color="#bdecff"/><stop offset="1" stop-color="#edfaff"/></linearGradient><linearGradient id="wside"><stop stop-color="#76c8ff"/><stop offset=".2" stop-color="#3974e3"/><stop offset=".63" stop-color="#84c7ff"/><stop offset="1" stop-color="#133eaf"/></linearGradient>')+
 '</defs><ellipse cx="176" cy="299" rx="113" ry="16" filter="url(#'+type+'blur)" fill="url(#'+type+'sh)"/>'+
 '<g class="floater"><g transform="'+(k?'translate(-2,10) rotate(13,170,157) skewX(-4)':'translate(12,4) rotate(-10,168,160) scale(.96)')+'">'+(k?key:waveArt)+'</g></g>'+
 spark(57,36,14,'#fff',-.5)+spark(292,78,20,'#fff',-1)+spark(305,100,7,'#fff',-.1)+spark(41,260,10,k?'#342709':'#8bfaff',-2)+'</svg></div>';
}

