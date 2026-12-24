const QUIZ_STYLE = "/* College Quiz registration */\n* { box-sizing: border-box }\nbody {\n  margin: 0;\n  padding: 15px 19px;\n  font: 15px/1.4 system-ui, sans-serif;\n  background: #fff;\n  color: #141e40;\n}\n#quiz {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1.18fr;\n  align-items: center;\n  gap: 12px 8px;\n  margin: auto;\n  max-width: 700px;\n}\n#title {\n  grid-column: 1 / -1;\n  margin: 0; padding: 2px 0 2px 60px;\n  position: relative;\n  font-size: 23px; letter-spacing: -.9px;\n}\n#title::before {\n  content: \"\"; position: absolute;\n  inset: 0 auto 0 0; width: 50px;\n  background: var(--trophy) center / contain no-repeat;\n  animation: present .65s both;\n}\n#title::after {\n  display: block; content: \"Pick a student and a team, then press Join.\";\n  font-size: 12px; font-weight: 500;\n  letter-spacing: -.15px; color: #58647e;\n}\n#list {\n  grid-column: 1 / -1;\n  display: flex; padding: 0; margin: 0;\n  gap: 8px;\n  list-style: none;\n}\n#list li {\n  cursor: pointer; user-select: none;\n  flex: 1 1 0; min-width: 0;\n  text-align: center; overflow-wrap: anywhere;\n  font-weight: 730; font-size: 15px;\n  padding: 7px 2px 10px;\n  color: #20284a; background: #fff6e9;\n  position: relative;\n  border: 1.5px solid #f3e4cf; border-radius: 16px;\n  transition: background .25s, box-shadow .25s, transform .22s;\n  animation: rise .38s both;\n  --art: var(--a);\n}\n#list li:nth-child(2) {\n  background: #e5f9f5; border-color: #ccefe7;\n  --art: var(--k); animation-delay: .06s;\n}\n#list li:nth-child(3) {\n  background: #f2edff; border-color: #e4dafa;\n  --art: var(--m); animation-delay: .12s;\n}\n#list li:nth-child(n+4) {\n  background: #edf4ff; border-color: #d5e6ff;\n  --art: var(--d);\n}\n#list li::before {\n  content: \"\"; display: block;\n  height: 49px; margin: 0 auto 1px;\n  background: var(--art) center / contain no-repeat;\n  transition: transform .3s cubic-bezier(.17,.91,.22,1.75);\n}\n#list li::after {\n  display: block; content: \"Player\";\n  font-size: 11px; color: #5b657b; font-weight: 500;\n}\n#list li.guest::after { content: \"Guest\" }\n#list li[data-kind=\"other\"]::after { content: \"Student\" }\n#list li:hover::before { transform: translateY(-3px) rotate(-6deg) scale(1.08) }\n#list li[aria-pressed=\"true\"] {\n  box-shadow: 0 0 0 2px #4743e8, 0 7px 15px #3734ec1c;\n  border-color: white;\n  background: #eef0ff var(--tick) no-repeat right 5px top 5px / 18px;\n  color: #3833c4;\n}\n#list li[aria-pressed=\"true\"]::before { animation: tap .5s both }\n#quiz form { display: contents }\nlabel,button {\n  font: inherit; font-size: 14px;\n  display: flex; align-items: center; justify-content: center;\n  gap: 6px; border-radius: 11px; font-weight: 650;\n  cursor: pointer; min-height: 40px;\n  border: 1px solid #dce1ed; color: #35425f;\n  background: white; transition: .2s;\n}\ninput { margin: 0; width: 14px; height: 14px; accent-color: #2368f2 }\nlabel:has(input:checked) { color: #1356d1; background:#eaf2ff; border-color:#74a1ff }\nlabel:has([value=\"Red\"]:checked) { color: #bc2540; background:#fff0f1; border-color:#ef7187 }\ninput[value=\"Red\"] { accent-color: #db2747 }\nbutton {\n  border: 0; color: white; background: #4542df;\n  box-shadow: 0 3px 7px #211a9717;\n}\nbutton:hover { filter: brightness(1.1); transform: translateY(-1px) }\nbutton:active { transform: scale(.96) }\n:focus-visible { outline: 3px solid #382ae6; outline-offset: 3px }\n#msg {\n  grid-column: 1 / -1;\n  margin: 0; padding: 9px 12px; border-radius: 10px;\n  font-size: 13px; font-weight: 600;\n  color: #505f7e; background: #f2f5fa;\n  overflow-wrap: anywhere;\n}\n#msg.ready { color: green; font-weight: 700 }\n#msg[data-state=\"pick\"] { color: #3731a9; background: #eeeefe }\n#msg[data-state=\"warn\"] { color:#a63912; background:#fff2df }\n#msg[data-state=\"joined\"] {\n  color:#07644c; background:#dff9ed;\n  display:flex; justify-content:space-between; align-items:center;\n  gap:4px; padding:6px 8px 6px 12px;\n}\n#msg[data-state=\"joined\"]::before { content:\"\u2713\"; margin-right:1px }\n#msg[data-state=\"joined\"] button { background:#096851; color:white; min-height:30px; font-size:12px; padding:4px 10px; flex:none; margin-left:auto; border-radius:7px }\n.hit, #list li.hit {\n  outline:2px solid #ebb602;\n  outline-offset:-2px;\n  box-shadow:inset 0 -5px #ffdb50;\n}\n#list li.hit[aria-pressed=\"true\"] {\n  outline-color:#4542df;\n  box-shadow:inset 0 -5px #ffdb50,0 0 0 2px #4542df;\n}\n#quiz[hidden] { display:none }\n#round { max-width:620px; padding:6px 0; margin:auto }\n#round h2 { font-size:18px; line-height:1.2; margin:10px 0 15px }\n#round strong { font-size:12px; color:#564bd9 }\n#round button { display:block; width:100%; margin:7px 0; padding:9px; font-size:13px; background:#edeeff; color:#3533b1; box-shadow:none }\n#round button.correct { color:#08674d; background:#d9f9eb }\n#round button.wrong { color:#a61b3b; background:#ffe6ea }\n#round p { font-size:13px; line-height:1.38; margin:10px 0 }\n#round button:last-child { background:#463add; color:white }\n@media(max-width:370px){\n  body { padding:12px }\n  #quiz { gap:9px 7px }\n  #title { font-size:20px; padding-left:48px }\n  #title::before { width:42px }\n  #title::after { font-size:11px }\n  #list li { font-size:14px }\n  #list li::before { height:41px }\n  #list li[aria-pressed=true] { background-size:14px }\n  #msg { font-size:12px }\n}\n@keyframes present { from {transform:scale(.45) rotate(-24deg)} 60%{transform:scale(1.12) rotate(8deg)} }\n@keyframes tap { 35%{transform:translateY(-7px) scale(1.13) rotate(-5deg)} 70%{transform:rotate(5deg)} }\n@keyframes rise { from { opacity:0;transform:translateY(10px) } }\n@media(prefers-reduced-motion:reduce){\n  *,:before,:after { animation:none !important; transition:none !important }\n}\n/* Original vector icons, stored locally for offline use. */\n:root {\n  --tick: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Ccircle cx='10' cy='10' r='10' fill='%234542df'/%3E%3Cpath d='m5 10 3 3 6-6' stroke='white' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\");\n  --trophy: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23fff896%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23ffdc32%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23ffa217%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ed7300%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23ffdc32%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23ed7300%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cg%20transform%3D%22rotate%2810%2050%2050%29%22%3E%3Cpath%20d%3D%22M29%2023H8C8%2044%2014%2058%2036%2058M71%2023h21Q91%2058%2065%2058%22%20fill%3D%22none%22%20stroke%3D%22%23ea8702%22%20stroke-width%3D%228%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M29%2020H8C8%2042%2014%2055%2036%2055M71%2020h21Q91%2055%2065%2055%22%20fill%3D%22none%22%20stroke%3D%22%23ffd54a%22%20stroke-width%3D%226%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20fill%3D%22url%28%23b%29%22%20d%3D%22M44%2052v12Q42%2078%2032%2078v5h37v-5Q57%2077%2056%2065V52%22%2F%3E%3Cpath%20d%3D%22M21%2016h58c0%2037-14%2049-29%2049S23%2054%2021%2016%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%23f09918%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M27%2022q0%2019%209%2026%22%20fill%3D%22none%22%20stroke%3D%22%23fff9a4%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3Crect%20x%3D%2218%22%20y%3D%2210%22%20width%3D%2264%22%20height%3D%229%22%20rx%3D%224.5%22%20fill%3D%22%23ffae20%22%2F%3E%3Crect%20x%3D%2218%22%20y%3D%229%22%20width%3D%2264%22%20height%3D%227%22%20rx%3D%223.5%22%20fill%3D%22%23ffe876%22%2F%3E%3Cpath%20fill%3D%22%23fffcce%22%20d%3D%22M50%2022l5%2010%2011%201.5-8%208%202%2011-10-5-10%205%202-11-8-8L45%2032z%22%2F%3E%3Crect%20x%3D%2226%22%20y%3D%2278%22%20width%3D%2248%22%20height%3D%2215%22%20rx%3D%225%22%20fill%3D%22%23343581%22%2F%3E%3Crect%20x%3D%2236%22%20y%3D%2281%22%20width%3D%2228%22%20height%3D%228%22%20rx%3D%222%22%20fill%3D%22%23ffda52%22%2F%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23ffbd1c%22%20d%3D%22M85%2050q0%208%208%209-8%201-8%2010-1-9-9-10%208-1%209-9M11%2057q0%205%206%206-6%200-6%207-1-7-7-7%206-1%207-6%22%2F%3E%3C%2Fsvg%3E\");\n  --a: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23ffdfae%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23ffb05d%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23f57541%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b43b25%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23ffb05d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b43b25%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%23b43b25%22%20opacity%3D%22.17%22%2F%3E%3Cg%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%23b43b25%22%20stroke-width%3D%221.5%22%3E%3Cpath%20d%3D%22M13%2048L14%2015Q15%208%2023%2012L47%2031M84%2048L83%2015Q82%208%2074%2012L52%2031%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M19%2035L20%2018L36%2029M79%2035L78%2018L64%2029%22%20fill%3D%22%23ff916b%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%23b43b25%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\");\n  --k: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23b1fcf0%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%2350dbce%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%230caaa6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23166a76%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2350dbce%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23166a76%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%23166a76%22%20opacity%3D%22.17%22%2F%3E%3Cpath%20d%3D%22M50%2035V12%22%20stroke%3D%22%23237776%22%20stroke-width%3D%225%22%2F%3E%3Ccircle%20cx%3D%2250%22%20cy%3D%2211%22%20r%3D%228.5%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%23147d78%22%20stroke-width%3D%221.3%22%2F%3E%3Crect%20x%3D%224%22%20y%3D%2244%22%20width%3D%2292%22%20height%3D%2225%22%20rx%3D%2211%22%20fill%3D%22url%28%23p%29%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%23166a76%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Crect%20fill%3D%22url%28%23eye%29%22%20x%3D%2219%22%20y%3D%2240%22%20width%3D%2262%22%20height%3D%2234%22%20rx%3D%2214%22%2F%3E%3Cg%20fill%3D%22%237cfff3%22%3E%3Crect%20x%3D%2230%22%20y%3D%2248%22%20width%3D%227%22%20height%3D%2214%22%20rx%3D%223.5%22%2F%3E%3Crect%20x%3D%2263%22%20y%3D%2248%22%20width%3D%227%22%20height%3D%2214%22%20rx%3D%223.5%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%237cfff3%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20d%3D%22M44%2060q6%209%2012%200%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E\");\n  --m: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23f5d6ff%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23a16bf6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%236038b2%22%20opacity%3D%22.17%22%2F%3E%3Cellipse%20cx%3D%2237%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%28-24%2037%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%2824%2065%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%236038b2%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\");\n  --d: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23d8ecff%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%2383b3ff%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%234587ed%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23254a92%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2383b3ff%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23254a92%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%23254a92%22%20opacity%3D%22.17%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%23254a92%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\");\n}\n";
window.LESSONS = [
 {
  "track": "js",
  "slide": 1,
  "id": "start",
  "title": "The College Quiz",
  "group": "JavaScript basics",
  "desc": "Choose a student and a team. Join the team, then play a one-question quiz. The page keeps the result locally for this round.",
  "parts": [
   [
    "1  Pick a student",
    "Click any name. A check mark shows your selection."
   ],
   [
    "2  Pick a team",
    "Blue starts checked. Select Red to switch."
   ],
   [
    "3  Join",
    "Register the student and see a confirmation."
   ],
   [
    "4  Play",
    "Answer one question to score a point."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which part of the quiz changes when you join a different team?\", [\"The message in the paragraph\", \"The HTML filename\"], 0, \"The handler writes to the status paragraph. The page stays open.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Choose Kabir, then Red and Join. You should see Kabir joined Red. Play quiz opens one practice question.",
  "trial": "Sign up Mira for Blue. Check the new message, then press Play quiz.",
  "why": "HTML creates the registration form. CSS draws the student cards. JavaScript remembers your selection, reads the checked radio and shows the result. This is a practice round. It sends no information to a server.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction",
  "quiz": true,
  "snippet": "const register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});"
 },
 {
  "track": "js",
  "slide": 2,
  "id": "basics",
  "title": "What is JavaScript?",
  "group": "JavaScript basics",
  "desc": "JavaScript is a programming language. In a browser it can store data, respond to events and change the page through browser APIs.",
  "parts": [
   [
    "const",
    "Creates a binding that cannot be reassigned."
   ],
   [
    "team",
    "A name we chose for a piece of data."
   ],
   [
    "=",
    "Stores the value on the right in the binding."
   ],
   [
    "\"Blue\"",
    "A string, which is text enclosed in quotes."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const team = \"Blue\";\nlet score = 2;\nscore += 1;\n\nfunction report(name, points) {\n  return name + \" has \" + points + \" points\";\n}\nconst result = report(team, score);\ndocument.querySelector(\"#msg\").textContent = result;\nconsole.log(result);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which declaration lets us reassign a score?\", [\"const score = 2\", \"let score = 2\"], 1, \"A let binding can receive a new value. A const binding cannot be reassigned.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Blue has 3 points",
  "trial": "Change score to 9. How many points appear?",
  "why": "A function turns the two inputs into a string. const protects a binding from reassignment. let allows the score to change.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
  "quiz": true,
  "snippet": "const team = \"Blue\";\nlet score = 2;\nscore += 1;\n\nfunction report(name, points) {\n  return name + \" has \" + points + \" points\";\n}\nconst result = report(team, score);\ndocument.querySelector(\"#msg\").textContent = result;\nconsole.log(result);"
 },
 {
  "track": "js",
  "slide": 3,
  "id": "tree",
  "title": "The DOM tree",
  "group": "The DOM",
  "desc": "The browser turns HTML into a tree of objects called the DOM. Pick Kabir on either side. Watch the path from the quiz to the list and its second child.",
  "parts": [
   [
    "document",
    "The browser’s entire document."
   ],
   [
    "#quiz",
    "The main element holds the quiz registration form."
   ],
   [
    "#list",
    "The list is a child of main and the parent of the three names."
   ],
   [
    "children",
    "The three names are sibling elements. Select one to see its index."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const list = document.getElementById(\"list\");\n\n// Click a student to inspect the selected child.\nlist.addEventListener(\"click\", event => {\n  const row = event.target.closest(\"li\");\n  if (!row) return;\n  const index = [...list.children].indexOf(row);\n  console.log(\"list.children[\" + index + \"] → \" + row.textContent);\n});\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which name is list.children[1]?\", [\"Asha\", \"Kabir\"], 1, \"The JavaScript index starts at zero. Kabir is the second element.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Kabir is the second child. The console shows list.children[1] → Kabir. Choose Red and press Join to see Kabir joined Red.",
  "trial": "Pick Mira from the tree, then switch to Blue and click Join. Try the one-question quiz.",
  "why": "The list is the parent of three li elements. children counts only element nodes. Asha is at index 0, Kabir at 1 and Mira at 2. Click a different name and watch the index change. The drawing focuses on the list branch.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Element/children",
  "quiz": true,
  "snippet": "const list = document.getElementById(\"list\");\n\n// Click a student to inspect the selected child.\nlist.addEventListener(\"click\", event => {\n  const row = event.target.closest(\"li\");\n  if (!row) return;\n  const index = [...list.children].indexOf(row);\n  console.log(\"list.children[\" + index + \"] → \" + row.textContent);\n});"
 },
 {
  "track": "js",
  "slide": 4,
  "id": "nodes",
  "title": "Core, HTML and XML DOM",
  "group": "The DOM",
  "desc": "Core DOM interfaces describe nodes in any document. HTML adds controls and page-specific APIs. XML preserves case and supports namespaces.",
  "parts": [
   [
    "DOMParser",
    "A browser object that reads markup."
   ],
   [
    "parseFromString",
    "Builds a separate document from a string."
   ],
   [
    "application/xml",
    "Treat the text as XML. Names are case-sensitive."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const title = document.getElementById(\"title\");\nconsole.log(title.nodeName, title.firstChild.nodeType);\nconst xml = new DOMParser().parseFromString(\n  \"<quiz><Team>Blue</Team></quiz>\", \"application/xml\"\n);\nconsole.log(xml.querySelector(\"Team\").textContent);\nconsole.log(xml.querySelector(\"team\"));\ntitle.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"In XML, does team match the tag Team?\", [\"No\", \"Yes\"], 0, \"XML preserves the exact case of tag names.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "H1 3\nBlue\nnull",
  "trial": "Change Team to team in both XML tags. Change the first query to team as well.",
  "why": "A text node has nodeType 3. Core, HTML and XML describe interfaces and document formats. They do not mean that one page has three separate DOM trees.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString",
  "quiz": true,
  "snippet": "const title = document.getElementById(\"title\");\nconsole.log(title.nodeName, title.firstChild.nodeType);\nconst xml = new DOMParser().parseFromString(\n  \"<quiz><Team>Blue</Team></quiz>\", \"application/xml\"\n);\nconsole.log(xml.querySelector(\"Team\").textContent);\nconsole.log(xml.querySelector(\"team\"));\ntitle.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 5,
  "id": "shadow",
  "title": "Light DOM and Shadow DOM",
  "group": "The DOM",
  "desc": "The light DOM is the regular document tree. An element can host a separate shadow tree. Document selectors do not cross that boundary.",
  "parts": [
   [
    "host",
    "The ordinary element holding a component."
   ],
   [
    "attachShadow",
    "Creates a shadow root on that host."
   ],
   [
    "open",
    "Allows other code to read host.shadowRoot."
   ],
   [
    "querySelector",
    "Search from the correct root to find its contents."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<strong>Regular heading</strong>\n<div id=\"badge\"></div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\nstrong { color: #205ae0 }\n#badge { padding: 15px 0 }",
  "js": "const host = document.querySelector(\"#badge\");\nconst root = host.attachShadow({ mode: \"open\" });\nroot.innerHTML = '<strong id=\"team\">Blue team</strong>';\nconsole.log(document.querySelector(\"#team\"));\nconsole.log(root.querySelector(\"#team\").textContent);",
  "out": "null\nBlue team",
  "trial": "Change the shadow label to Red team. Add a strong rule in CSS. Which label changes colour?",
  "why": "A closed root hides the shadowRoot accessor, although code holding the returned root can still use it. Shadow trees encapsulate a component. They are not a security boundary.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM"
 },
 {
  "track": "js",
  "slide": 5,
  "id": "virtual",
  "title": "What is a virtual DOM?",
  "group": "The DOM",
  "desc": "Some UI libraries store a lightweight description of the interface in memory. Comparing two descriptions helps decide which real nodes need an update.",
  "parts": [
   [
    "before",
    "The description of the old message."
   ],
   [
    "after",
    "The description of the new message."
   ],
   [
    "textContent",
    "The browser applies the chosen edit to the real paragraph."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Waiting</p>\n</main>",
  "js": "const before = { text: \"Waiting\" };\nconst after = { text: \"Joined Red\" };\nconst msg = document.querySelector(\"#msg\");\nif (before.text !== after.text) {\n  msg.textContent = after.text;\n  console.log(\"One message updated\");\n}\nconsole.log(msg.textContent);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Where can you look up a label inside an open shadow tree?\", [\"document.querySelector only\", \"host.shadowRoot.querySelector\"], 1, \"Start the search inside the shadow root to reach its contents.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "One message updated\nJoined Red",
  "trial": "Set after.text to Waiting. Only the final log runs.",
  "why": "This tiny comparison models the idea. A virtual DOM is a library technique, not a browser root or an API like attachShadow.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
  "quiz": true,
  "snippet": "const before = { text: \"Waiting\" };\nconst after = { text: \"Joined Red\" };\nconst msg = document.querySelector(\"#msg\");\nif (before.text !== after.text) {\n  msg.textContent = after.text;\n  console.log(\"One message updated\");\n}\nconsole.log(msg.textContent);"
 },
 {
  "track": "js",
  "slide": 6,
  "id": "id",
  "title": "getElementById",
  "group": "Finding elements",
  "desc": "getElementById takes a plain ID. It returns one element or null. textContent reads or changes the text inside it.",
  "parts": [
   [
    "document.",
    "The page you want to search."
   ],
   [
    "get",
    "Look up an existing node."
   ],
   [
    "Element",
    "Return one HTML element if it exists."
   ],
   [
    "By",
    "The next part names the lookup rule."
   ],
   [
    "Id",
    "Use its exact id attribute."
   ],
   [
    "(\"title\")",
    "Pass plain text. Leave out the CSS # symbol."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const title = document.getElementById(\"title\");\nconsole.log(title.textContent);\ntitle.textContent = \"Quiz is open\";\nconsole.log(title.textContent);\ntitle.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which argument finds id=\\\"title\\\" with getElementById?\", [\"\\\"title\\\"\", \"\\\"#title\\\"\"], 0, \"A direct ID lookup expects the literal ID value.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "College Quiz\nQuiz is open",
  "trial": "Replace the new heading with your college name.",
  "why": "This method takes a literal ID. Passing \"#title\" would look for an ID that includes the hash. Missing IDs return null. The gold marker shows a code match. A purple check means you selected a student.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById",
  "quiz": true,
  "snippet": "const title = document.getElementById(\"title\");\nconsole.log(title.textContent);\ntitle.textContent = \"Quiz is open\";\nconsole.log(title.textContent);\ntitle.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 7,
  "id": "class",
  "title": "getElementsByClassName",
  "group": "Finding elements",
  "desc": "getElementsByClassName returns a live HTMLCollection. Use the class name without a dot. Index 0 means the first match.",
  "parts": [
   [
    "get",
    "Look up existing nodes."
   ],
   [
    "Elements",
    "The result can hold many elements."
   ],
   [
    "ByClassName",
    "Test a space-separated set of class names."
   ],
   [
    "(\"player\")",
    "Use a plain class name without a dot."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const players =\n  document.getElementsByClassName(\"player\");\nconsole.log(players.length);\nconsole.log(players[0].textContent);\nconsole.log(players[1].textContent);\nfor (const p of players) p.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which method finds both team controls by name?\", [\"getElementById(\\\"team\\\")\", \"getElementsByName(\\\"team\\\")\"], 1, \"The two radio controls share the same name attribute.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\nAsha\nKabir",
  "trial": "Change \"player\" to \"guest\". Remove the line that reads players[1], then press Run. Why is there only one result?",
  "why": "Asha and Kabir share a class. A live HTMLCollection updates when matching elements enter or leave the tree.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByClassName",
  "quiz": true,
  "snippet": "const players =\n  document.getElementsByClassName(\"player\");\nconsole.log(players.length);\nconsole.log(players[0].textContent);\nconsole.log(players[1].textContent);\nfor (const p of players) p.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 7,
  "id": "tag",
  "title": "getElementsByTagName",
  "group": "Finding elements",
  "desc": "getElementsByTagName finds all elements with a given tag name. A guest is also an li, so this live collection includes Mira.",
  "parts": [
   [
    "getElements",
    "Return a live HTMLCollection."
   ],
   [
    "ByTagName",
    "Match the HTML tag that defines each element."
   ],
   [
    "(\"li\")",
    "Include every list item, even the guest."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const items = document.getElementsByTagName(\"li\");\nconsole.log(items.length);\nfor (const item of items) {\n  console.log(item.textContent);\n}\nfor (const item of items) item.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which method finds both team controls by name?\", [\"getElementById(\\\"team\\\")\", \"getElementsByName(\\\"team\\\")\"], 1, \"The two radio controls share the same name attribute.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "3\nAsha\nKabir\nMira",
  "trial": "Use \"button\" as the tag. What text does the loop print?",
  "why": "A tag describes the kind of element. A class describes a group you assign. Mira has a different class but the same tag.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByTagName",
  "quiz": true,
  "snippet": "const items = document.getElementsByTagName(\"li\");\nconsole.log(items.length);\nfor (const item of items) {\n  console.log(item.textContent);\n}\nfor (const item of items) item.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 7,
  "id": "name",
  "title": "getElementsByName",
  "group": "Finding elements",
  "desc": "getElementsByName returns a live NodeList of elements with the given name attribute. Both radio buttons use the name team.",
  "parts": [
   [
    "getElements",
    "Return zero or more matching elements."
   ],
   [
    "ByName",
    "Test the name attribute, often used on controls."
   ],
   [
    "(\"team\")",
    "Find both radio options in the same group."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const teams = document.getElementsByName(\"team\");\nconsole.log(teams.length);\nfor (const team of teams) {\n  console.log(team.value);\n}\nteams.forEach(t => t.parentElement.classList.add(\"hit\"));\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which method finds both team controls by name?\", [\"getElementById(\\\"team\\\")\", \"getElementsByName(\\\"team\\\")\"], 1, \"The two radio controls share the same name attribute.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\nBlue\nRed",
  "trial": "Change only the JavaScript lookup from \"team\" to \"house\". How many radio buttons match now?",
  "why": "The result is a live NodeList. Both buttons share a name, even though only one can be checked.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByName",
  "quiz": true,
  "snippet": "const teams = document.getElementsByName(\"team\");\nconsole.log(teams.length);\nfor (const team of teams) {\n  console.log(team.value);\n}\nteams.forEach(t => t.parentElement.classList.add(\"hit\"));"
 },
 {
  "track": "js",
  "slide": 7,
  "id": "namespace",
  "title": "getElementsByTagNameNS",
  "group": "Finding elements",
  "desc": "getElementsByTagNameNS takes a namespace URI and a local tag name. It returns a live HTMLCollection. This is useful for XML and SVG.",
  "parts": [
   [
    "getElements",
    "Build a live HTMLCollection."
   ],
   [
    "ByTagName",
    "Use the local name of the tag."
   ],
   [
    "NS",
    "The namespace URI distinguishes vocabularies such as HTML and SVG."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const ns = document.documentElement.namespaceURI;\nconst items = document.getElementsByTagNameNS(ns, \"li\");\nconsole.log(items.length);\nconsole.log(items[2].textContent);\nitems[2].classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which method finds both team controls by name?\", [\"getElementById(\\\"team\\\")\", \"getElementsByName(\\\"team\\\")\"], 1, \"The two radio controls share the same name attribute.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "3\nMira",
  "trial": "Use \"button\" instead of \"li\". Change both indexes from 2 to 0 to find the Join button.",
  "why": "The namespace plus local name is more precise when different vocabularies use the same tag name.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByTagNameNS",
  "quiz": true,
  "snippet": "const ns = document.documentElement.namespaceURI;\nconst items = document.getElementsByTagNameNS(ns, \"li\");\nconsole.log(items.length);\nconsole.log(items[2].textContent);\nitems[2].classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 8,
  "id": "first",
  "title": "querySelector",
  "group": "Finding elements",
  "desc": "querySelector takes a CSS selector. It returns the first match in document order, or null when nothing matches.",
  "parts": [
   [
    "query",
    "Search the tree from this root."
   ],
   [
    "Selector",
    "Interpret a CSS pattern and return the first match."
   ],
   [
    "(\".player\")",
    "The dot asks for a class."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const first = document.querySelector(\".player\");\nconsole.log(first.textContent);\nconsole.log(document.querySelector(\".absent\"));\nfirst.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Dev joins after querySelectorAll runs. How many players are in the saved list?\", [\"2\", \"3\"], 0, \"The saved NodeList has static membership. A fresh query would see all three.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Asha\nnull",
  "trial": "Change \".player\" to \".guest\". Mira is the first guest.",
  "why": "The first match in document order wins. A valid rule that finds nothing returns null. A syntactically invalid selector throws a SyntaxError.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector",
  "quiz": true,
  "snippet": "const first = document.querySelector(\".player\");\nconsole.log(first.textContent);\nconsole.log(document.querySelector(\".absent\"));\nfirst.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 8,
  "id": "all",
  "title": "querySelectorAll",
  "group": "Finding elements",
  "desc": "querySelectorAll returns a static NodeList. Use length to count matches and forEach to visit each one.",
  "parts": [
   [
    "querySelector",
    "Search using a CSS pattern."
   ],
   [
    "All",
    "Include every match in tree order."
   ],
   [
    "(\".player\")",
    "The same pattern now finds two students."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const all = document.querySelectorAll(\".player\");\nconsole.log(all.length);\nall.forEach(p => console.log(p.textContent));\nconsole.log(document.querySelectorAll(\".absent\").length);\nall.forEach(p => p.classList.add(\"hit\"));\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Dev joins after querySelectorAll runs. How many players are in the saved list?\", [\"2\", \"3\"], 0, \"The saved NodeList has static membership. A fresh query would see all three.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\nAsha\nKabir\n0",
  "trial": "Use \"li\" to include the guest. Predict the new length.",
  "why": "This NodeList is static. The collection keeps its original membership, although the nodes in it can still change.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll",
  "quiz": true,
  "snippet": "const all = document.querySelectorAll(\".player\");\nconsole.log(all.length);\nall.forEach(p => console.log(p.textContent));\nconsole.log(document.querySelectorAll(\".absent\").length);\nall.forEach(p => p.classList.add(\"hit\"));"
 },
 {
  "track": "js",
  "slide": 8,
  "id": "live",
  "title": "Live vs static lists",
  "group": "Finding elements",
  "desc": "A live collection updates its membership after a change. A static NodeList keeps its original members until you run the query again.",
  "parts": [
   [
    "live",
    "Tracks the current elements with class player."
   ],
   [
    "fixed",
    "Keeps the earlier membership."
   ],
   [
    "append",
    "Adds Dev to the list."
   ],
   [
    "length",
    "Compare the counts after the insert."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const live = document.getElementsByClassName(\"player\");\nconst fixed = document.querySelectorAll(\".player\");\nconsole.log(live.length, fixed.length);\nconst row = document.createElement(\"li\");\nrow.className = \"player\";\nrow.textContent = \"Dev\";\ndocument.getElementById(\"list\").append(row);\nconsole.log(live.length, fixed.length);\nrow.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Dev joins after querySelectorAll runs. How many players are in the saved list?\", [\"2\", \"3\"], 0, \"The saved NodeList has static membership. A fresh query would see all three.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2 2\n3 2",
  "trial": "Add console.log(document.querySelectorAll(\".player\").length); to see the new count.",
  "why": "Dev joins after the two lookups. The live class collection grows from 2 to 3. The static NodeList remains at 2. The gold line marks the newly inserted player.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/NodeList",
  "quiz": true,
  "snippet": "const live = document.getElementsByClassName(\"player\");\nconst fixed = document.querySelectorAll(\".player\");\nconsole.log(live.length, fixed.length);\nconst row = document.createElement(\"li\");\nrow.className = \"player\";\nrow.textContent = \"Dev\";\ndocument.getElementById(\"list\").append(row);\nconsole.log(live.length, fixed.length);\nrow.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 8,
  "id": "missing",
  "title": "Missing matches and errors",
  "group": "Finding elements",
  "desc": "A valid selector can match nothing. Check the returned value before reading a property. A malformed CSS selector throws a SyntaxError.",
  "parts": [
   [
    "null",
    "No single element matched."
   ],
   [
    "length",
    "An empty collection has length zero."
   ],
   [
    "#title",
    "CSS ID syntax belongs in querySelector."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const player = document.querySelector(\".absent\");\nconsole.log(player === null);\nconsole.log(document.querySelectorAll(\".absent\").length);\nconsole.log(document.getElementById(\"#title\"));\nconsole.log(document.querySelector(\"#title\").textContent);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Dev joins after querySelectorAll runs. How many players are in the saved list?\", [\"2\", \"3\"], 0, \"The saved NodeList has static membership. A fresh query would see all three.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "true\n0\nnull\nCollege Quiz",
  "trial": "Change \"#title\" to \"title\" only inside getElementById. The plain ID finds the heading.",
  "why": "Try an unmatched bracket in querySelector(\"[\") to see a syntax error. Use ?.textContent or an if guard before reading a missing node.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector",
  "quiz": true,
  "snippet": "const player = document.querySelector(\".absent\");\nconsole.log(player === null);\nconsole.log(document.querySelectorAll(\".absent\").length);\nconsole.log(document.getElementById(\"#title\"));\nconsole.log(document.querySelector(\"#title\").textContent);"
 },
 {
  "track": "js",
  "slide": 9,
  "id": "basic",
  "title": "Basic CSS selectors",
  "group": "CSS selectors",
  "desc": "A hash selects an ID. A dot selects a class. A tag needs no prefix. A star matches any element within the chosen scope.",
  "parts": [
   [
    "#title",
    "One unique ID."
   ],
   [
    ".player",
    "Every element in this class."
   ],
   [
    "li",
    "Every element with the given tag."
   ],
   [
    "*",
    "Any element in the chosen scope."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const page = document.querySelector(\"#quiz\");\nfor (const s of [\"#title\", \".player\", \"li\", \"#list > *\"]) {\n  console.log(s, page.querySelectorAll(s).length);\n}\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which rule means a list item with class guest?\", [\"li .guest\", \"li.guest\"], 1, \"No space means both conditions must hold on the same element.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "#title 1\n.player 2\nli 3\n#list > * 3",
  "trial": "Try \"li.guest\". It must match the tag and the class together.",
  "why": "A compound selector such as li.player requires both conditions on the same element. A space between li and .player would search inside the li.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators",
  "quiz": true,
  "snippet": "const page = document.querySelector(\"#quiz\");\nfor (const s of [\"#title\", \".player\", \"li\", \"#list > *\"]) {\n  console.log(s, page.querySelectorAll(s).length);\n}"
 },
 {
  "track": "js",
  "slide": 9,
  "id": "groups",
  "title": "Grouping and compound rules",
  "group": "CSS selectors",
  "desc": "A comma combines the results of separate selectors. A matching element appears only once, even if it satisfies both selectors.",
  "parts": [
   [
    ".player",
    "The first possible match."
   ],
   [
    ",",
    "The comma means either pattern can match."
   ],
   [
    ".guest",
    "Include Mira, the guest."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const rows =\n  document.querySelectorAll(\".player, .guest\");\nconsole.log(rows.length);\nrows.forEach(row => console.log(row.textContent));\nrows.forEach(row => row.classList.add(\"hit\"));\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which rule means a list item with class guest?\", [\"li .guest\", \"li.guest\"], 1, \"No space means both conditions must hold on the same element.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "3\nAsha\nKabir\nMira",
  "trial": "Try \"li, .player\". There are still only three distinct list items.",
  "why": "Each element appears at most once. A grouped CSS query returns nodes in document order, regardless of the order of the rules.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll",
  "quiz": true,
  "snippet": "const rows =\n  document.querySelectorAll(\".player, .guest\");\nconsole.log(rows.length);\nrows.forEach(row => console.log(row.textContent));\nrows.forEach(row => row.classList.add(\"hit\"));"
 },
 {
  "track": "js",
  "slide": 10,
  "id": "attributes",
  "title": "Attribute operators",
  "group": "CSS selectors",
  "desc": "Brackets select elements by attribute. The operators ^=, $= and *= check the beginning, ending and any part of a value.",
  "parts": [
   [
    "[name]",
    "An attribute with this name exists."
   ],
   [
    "=",
    "Exact attribute value."
   ],
   [
    "^=",
    "Value starts with the given text."
   ],
   [
    "$=",
    "Value ends with the given text."
   ],
   [
    "*=",
    "Value contains the given text."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const tests = ['input[name=\"team\"]', 'input[value^=\"B\"]',\n  'input[value$=\"d\"]', 'input[value*=\"lu\"]'];\nfor (const sel of tests) {\n  console.log(document.querySelectorAll(sel).length);\n}\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which selector matches the value Red by its last letter?\", [\"[value$=\\\"d\\\"]\", \"[value^=\\\"d\\\"]\"], 0, \"The dollar operator tests the end. The caret tests the beginning.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\n1\n1\n1",
  "trial": "Change B to R and use querySelector to read the matching value.",
  "why": "An attribute selector checks markup. For the current checked state use :checked. A typed input’s current value can also differ from its initial value attribute.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Attribute_selectors",
  "quiz": true,
  "snippet": "const tests = ['input[name=\"team\"]', 'input[value^=\"B\"]',\n  'input[value$=\"d\"]', 'input[value*=\"lu\"]'];\nfor (const sel of tests) {\n  console.log(document.querySelectorAll(sel).length);\n}"
 },
 {
  "track": "js",
  "slide": 10,
  "id": "words",
  "title": "Words and language tags",
  "group": "CSS selectors",
  "desc": "The ~= operator matches a complete space-separated word. The |= operator matches an exact value or a prefix followed by a hyphen.",
  "parts": [
   [
    "~=",
    "One whole word in a space-separated list."
   ],
   [
    "|=",
    "An exact value or a prefix followed by a hyphen."
   ],
   [
    "*=",
    "A substring, even inside a longer word."
   ]
  ],
  "html": "<main id=\"quiz\" lang=\"en-IN\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const q = s => document.querySelectorAll(s).length;\nconsole.log(q('[class~=\"player\"]'));\nconsole.log(q('[lang|=\"en\"]'));\nconsole.log(q('[class*=\"play\"]'));\nconsole.log(q('[class~=\"play\"]'));\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which selector matches the value Red by its last letter?\", [\"[value$=\\\"d\\\"]\", \"[value^=\\\"d\\\"]\"], 0, \"The dollar operator tests the end. The caret tests the beginning.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\n1\n2\n0",
  "trial": "Change en-IN to english. Why does the second count become zero?",
  "why": "The substring play occurs inside player, but it is not a complete class word. The language test accepts en and en-IN.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Attribute_selectors",
  "quiz": true,
  "snippet": "const q = s => document.querySelectorAll(s).length;\nconsole.log(q('[class~=\"player\"]'));\nconsole.log(q('[lang|=\"en\"]'));\nconsole.log(q('[class*=\"play\"]'));\nconsole.log(q('[class~=\"play\"]'));"
 },
 {
  "track": "js",
  "slide": 11,
  "id": "child",
  "title": "Descendant vs child",
  "group": "CSS selectors",
  "desc": "A space can reach any descendant. The > symbol requires a direct child. The li elements sit inside the ul.",
  "parts": [
   [
    "#quiz",
    "Start at the quiz container."
   ],
   [
    "space",
    "Look at any depth inside the container."
   ],
   [
    ">",
    "Check just the direct children."
   ],
   [
    "li",
    "Keep list items only."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "for (const s of [\"#quiz li\", \"#quiz > li\", \"#list > li\"]) {\n  console.log(s, document.querySelectorAll(s).length);\n}\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which selector gives only Kabir on the original list?\", [\"li:first-child ~ li\", \"li:first-child + li\"], 1, \"Plus selects the next element sibling. Tilde includes Mira as well.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "#quiz li 3\n#quiz > li 0\n#list > li 3",
  "trial": "Try \"#quiz > ul\". The list itself is a direct child of main.",
  "why": "There is a ul between main and each li. That extra level is why #quiz > li misses all three students.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators",
  "quiz": true,
  "snippet": "for (const s of [\"#quiz li\", \"#quiz > li\", \"#list > li\"]) {\n  console.log(s, document.querySelectorAll(s).length);\n}"
 },
 {
  "track": "js",
  "slide": 11,
  "id": "siblings",
  "title": "Adjacent and later siblings",
  "group": "CSS selectors",
  "desc": "The + combinator selects the next element sibling. The ~ combinator selects all later siblings that match.",
  "parts": [
   [
    "li",
    "Start from a list item."
   ],
   [
    "+",
    "Only the next element sibling can match."
   ],
   [
    "~",
    "Keep following siblings with the same parent."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const next = document.querySelector(\"li + li\");\nconsole.log(next.textContent);\nconst later = document.querySelectorAll(\"li ~ li\");\nlater.forEach(item => console.log(item.textContent));\nnext.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which selector gives only Kabir on the original list?\", [\"li:first-child ~ li\", \"li:first-child + li\"], 1, \"Plus selects the next element sibling. Tilde includes Mira as well.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Kabir\nKabir\nMira",
  "trial": "Try \".player + .guest\". Which player comes just before Mira?",
  "why": "The first li + li is Kabir. li ~ li includes Kabir and Mira. Both operators move forward.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Selectors/Selectors_and_combinators",
  "quiz": true,
  "snippet": "const next = document.querySelector(\"li + li\");\nconsole.log(next.textContent);\nconst later = document.querySelectorAll(\"li ~ li\");\nlater.forEach(item => console.log(item.textContent));\nnext.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 11,
  "id": "closest",
  "title": "matches and closest",
  "group": "CSS selectors",
  "desc": "matches checks the current element and returns a Boolean. closest checks that element first and then moves up to the nearest matching ancestor.",
  "parts": [
   [
    "person",
    "Start from the first list item."
   ],
   [
    "matches",
    "Ask if this exact element fits a rule."
   ],
   [
    "closest",
    "Test the element itself and then its ancestors."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const person = document.querySelector(\"li\");\nconsole.log(person.matches(\".player\"));\nconsole.log(person.closest(\"ul\").id);\nconsole.log(person.closest(\"form\"));\nperson.closest(\"ul\").classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which selector gives only Kabir on the original list?\", [\"li:first-child ~ li\", \"li:first-child + li\"], 1, \"Plus selects the next element sibling. Tilde includes Mira as well.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "true\nlist\nnull",
  "trial": "Replace \"ul\" with \"main\". The nearest main has the ID quiz.",
  "why": "matches returns a boolean. closest returns the nearest matching element or null. It is useful when a click originates inside a nested button.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Element/closest",
  "quiz": true,
  "snippet": "const person = document.querySelector(\"li\");\nconsole.log(person.matches(\".player\"));\nconsole.log(person.closest(\"ul\").id);\nconsole.log(person.closest(\"form\"));\nperson.closest(\"ul\").classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 11,
  "id": "scope",
  "title": "Scope a search",
  "group": "CSS selectors",
  "desc": "Calling querySelectorAll on an element limits the results to its descendants. :scope refers to that starting element.",
  "parts": [
   [
    "root",
    "The list where this query starts."
   ],
   [
    ":scope",
    "Stand for the root that owns the search."
   ],
   [
    "> .player",
    "Direct child elements with class player."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const root = document.getElementById(\"list\");\nconst hits = root.querySelectorAll(\":scope > .player\");\nconsole.log(hits.length);\nconsole.log(root.querySelector(\".guest\").textContent);\nhits.forEach(p => p.classList.add(\"hit\"));\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which selector gives only Kabir on the original list?\", [\"li:first-child ~ li\", \"li:first-child + li\"], 1, \"Plus selects the next element sibling. Tilde includes Mira as well.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\nMira",
  "trial": "Use \":scope > li\" to count all direct list items.",
  "why": "An element can run its own selector queries. Limit a query to one component to avoid changing elements in another.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:scope",
  "quiz": true,
  "snippet": "const root = document.getElementById(\"list\");\nconst hits = root.querySelectorAll(\":scope > .player\");\nconsole.log(hits.length);\nconsole.log(root.querySelector(\".guest\").textContent);\nhits.forEach(p => p.classList.add(\"hit\"));"
 },
 {
  "track": "js",
  "slide": 12,
  "id": "logic",
  "title": "Position and logic",
  "group": "CSS selectors",
  "desc": "Pseudo-classes test a condition. Here we find the second student, exclude players and check for a guest.",
  "parts": [
   [
    ":nth-child(2)",
    "Count element siblings from one."
   ],
   [
    ":not()",
    "Exclude a pattern."
   ],
   [
    ":is()",
    "Accept any listed pattern."
   ],
   [
    ":has()",
    "Test a relative selector, such as a descendant."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const find = s => document.querySelector(s);\nconsole.log(find(\"li:nth-child(2)\").textContent);\nconsole.log(find(\"li:not(.player)\").textContent);\nconsole.log(find(\"li:is(.guest, .player)\").textContent);\nconsole.log(find(\"ul:has(.guest)\").id);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"What does ul:has(.guest) select?\", [\"The list with a guest\", \"The guest herself\"], 0, \"The selector outside the parentheses names the target.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Kabir\nMira\nAsha\nlist",
  "trial": "Try \"li:last-child\" for Mira or \"li:first-child\" for Asha.",
  "why": "In a selector, :where() matches like :is() but contributes zero CSS specificity. Positions count element siblings, ignoring text nodes.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has",
  "alt": "const find = s => document.querySelector(s);\nconsole.log(find(\"li:nth-child(2)\").textContent);\nconsole.log(find(\"li:not(.player)\").textContent);\nconsole.log(find(\"li.guest, li.player\").textContent);\nconsole.log(find(\".guest\").closest(\"ul\").id);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"What does ul:has(.guest) select?\", [\"The list with a guest\", \"The guest herself\"], 0, \"The selector outside the parentheses names the target.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "requires": "has",
  "quiz": true,
  "snippet": "const find = s => document.querySelector(s);\nconsole.log(find(\"li:nth-child(2)\").textContent);\nconsole.log(find(\"li:not(.player)\").textContent);\nconsole.log(find(\"li:is(.guest, .player)\").textContent);\nconsole.log(find(\"ul:has(.guest)\").id);"
 },
 {
  "track": "js",
  "slide": 12,
  "id": "position",
  "title": "Child vs type position",
  "group": "CSS selectors",
  "desc": "Child rules count all element siblings. Type rules count only siblings with the same tag.",
  "parts": [
   [
    "first-child",
    "Must be the first element child."
   ],
   [
    "first-of-type",
    "Must be the first sibling with that tag."
   ],
   [
    "nth-of-type",
    "Count siblings of the same kind."
   ],
   [
    ":where()",
    "Group alternatives with zero specificity."
   ]
  ],
  "html": "<main>\n  <h2>College Quiz</h2>\n  <p>Asha</p>\n  <p>Kabir</p>\n  <p>Mira</p>\n</main>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "const pick = s => document.querySelector(s)?.textContent;\nconsole.log(pick(\"p:first-child\"));\nconsole.log(pick(\"p:first-of-type\"));\nconsole.log(pick(\"p:nth-of-type(2)\"));\nconsole.log(pick(\"p:last-child\"));\nconsole.log(pick(\":where(h2, p)\"));",
  "out": "undefined\nAsha\nKabir\nMira\nCollege Quiz",
  "trial": "Try p:nth-last-child(2) for Kabir or p:only-of-type for no match.",
  "why": "The heading is the first child. Asha is the first paragraph and the second element child. Optional chaining prevents a failed match from throwing.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes"
 },
 {
  "track": "js",
  "slide": 13,
  "id": "checked",
  "title": "Form states",
  "group": "CSS selectors",
  "desc": "The :checked pseudo-class matches the current selection. A radio group shares a name but its options have different values.",
  "parts": [
   [
    "input",
    "Look for input elements."
   ],
   [
    "[name=\"team\"]",
    "Keep only the team controls."
   ],
   [
    ":checked",
    "Keep the currently chosen option."
   ],
   [
    ".value",
    "Read that option’s value."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const chosen = document.querySelector(\n  'input[name=\"team\"]:checked'\n);\nconsole.log(chosen.value);\nchosen.parentElement.classList.add(\"hit\");\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which CSS rule finds only the current team radio?\", [\"input[name=team]\", \"input[name=team]:checked\"], 1, \"The name matches both choices. The state narrows that to one.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Blue",
  "trial": "Select Red and press Run. Read the selected team in the console. Use Reset to go back to Blue.",
  "why": "Use :enabled, :disabled, :required, :optional, :valid and :invalid to query controls by state. For an option use option:checked in native CSS.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:checked",
  "quiz": true,
  "snippet": "const chosen = document.querySelector(\n  'input[name=\"team\"]:checked'\n);\nconsole.log(chosen.value);\nchosen.parentElement.classList.add(\"hit\");"
 },
 {
  "track": "js",
  "slide": 13,
  "id": "form",
  "title": "Named form controls",
  "group": "CSS selectors",
  "desc": "The name attribute groups form controls. The form.elements collection finds controls on that form, and namedItem resolves the group by name.",
  "parts": [
   [
    "form.elements",
    "The controls associated with a form."
   ],
   [
    "namedItem",
    "Search the collection by id or name."
   ],
   [
    "value",
    "For these two radios, read the selected value."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const form = document.createElement(\"form\");\nform.append(...document.querySelectorAll(\"label\"));\ndocument.getElementById(\"quiz\").append(form);\nconst group = form.elements.namedItem(\"team\");\nconsole.log(group.length);\nconsole.log(group.value);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which CSS rule finds only the current team radio?\", [\"input[name=team]\", \"input[name=team]:checked\"], 1, \"The name matches both choices. The state narrows that to one.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\nBlue",
  "trial": "Pick Red, then press Run to read the new value from the radio group.",
  "why": "With multiple matches, namedItem returns a RadioNodeList. One match returns the individual control. A missing name returns null.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormControlsCollection/namedItem",
  "quiz": true,
  "snippet": "const form = document.createElement(\"form\");\nform.append(...document.querySelectorAll(\"label\"));\ndocument.getElementById(\"quiz\").append(form);\nconst group = form.elements.namedItem(\"team\");\nconsole.log(group.length);\nconsole.log(group.value);"
 },
 {
  "track": "js",
  "slide": 14,
  "id": "join",
  "title": "The Join event",
  "group": "Quiz interaction",
  "desc": "The Join button reads two values at click time. Pick a student, select a team and watch the confirmation change.",
  "parts": [
   [
    "join",
    "The button object."
   ],
   [
    "addEventListener",
    "Register code to respond to an event."
   ],
   [
    "\"click\"",
    "A mouse, keyboard or touch activation."
   ],
   [
    "textContent",
    "Replace a paragraph’s text."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"When should the handler read the selected team?\", [\"Inside the click callback\", \"Only at page load\"], 0, \"The student can change teams before each click.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Choose Kabir and click Join to see Kabir joined Blue. Select Red and press Join again.",
  "trial": "Press Join with no student selected. The form tells you which choice is missing.",
  "why": "The slide shows a simple team message. This version also reads the pressed student card. The register function checks both values, changes the message and offers a practice question.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
  "quiz": true,
  "snippet": "const register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});"
 },
 {
  "track": "js",
  "slide": 14,
  "id": "style",
  "title": "Change a CSS class",
  "group": "Quiz interaction",
  "desc": "classList.add applies the ready class from the page style. The text turns green and bold. contains checks membership.",
  "parts": [
   [
    "classList",
    "Access the classes on one element."
   ],
   [
    "add",
    "Apply a class without removing existing ones."
   ],
   [
    "contains",
    "Test whether that class is present."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const msg = document.querySelector(\"#msg\");\nmsg.textContent = \"Ready\";\nmsg.classList.add(\"ready\");\nconsole.log(msg.classList.contains(\"ready\"));\nconsole.log(msg.textContent);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"When should the handler read the selected team?\", [\"Inside the click callback\", \"Only at page load\"], 0, \"The student can change teams before each click.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "true\nReady",
  "trial": "Add msg.classList.remove(\"ready\"); before the first log. The result changes to false.",
  "why": "The ready class changes the paragraph to green. Picking a name replaces that message with a new registration.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Element/classList",
  "quiz": true,
  "snippet": "const msg = document.querySelector(\"#msg\");\nmsg.textContent = \"Ready\";\nmsg.classList.add(\"ready\");\nconsole.log(msg.classList.contains(\"ready\"));\nconsole.log(msg.textContent);"
 },
 {
  "track": "js",
  "slide": 14,
  "id": "create",
  "title": "Add and remove nodes",
  "group": "Quiz interaction",
  "desc": "createElement makes a new element. append places it inside the list. remove takes the element out of the page.",
  "parts": [
   [
    "createElement",
    "Make a new element in memory."
   ],
   [
    "append",
    "Insert the new node after the other children."
   ],
   [
    "remove",
    "Detach that element from its parent."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const list = document.getElementById(\"list\");\nconst row = document.createElement(\"li\");\nrow.textContent = \"Dev\";\nlist.append(row);\nconsole.log(list.children.length);\nrow.remove();\nconsole.log(list.children.length);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"When should the handler read the selected team?\", [\"Inside the click callback\", \"Only at page load\"], 0, \"The student can change teams before each click.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "4\n3",
  "trial": "Remove the row.remove() line. Dev stays on the page.",
  "why": "The preview ends where it started. The console shows both intermediate counts. Remove the last operation to keep the guest.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement",
  "quiz": true,
  "snippet": "const list = document.getElementById(\"list\");\nconst row = document.createElement(\"li\");\nrow.textContent = \"Dev\";\nlist.append(row);\nconsole.log(list.children.length);\nrow.remove();\nconsole.log(list.children.length);"
 },
 {
  "track": "js",
  "slide": 14,
  "id": "test",
  "title": "Predict the results",
  "group": "Quiz interaction",
  "desc": "A class groups players. A tag and a position identify a specific row. The checked radio button tells us which team the student chose.",
  "parts": [
   [
    "length",
    "How many players are there?"
   ],
   [
    "nth-child",
    "Who is the second list item?"
   ],
   [
    ":checked",
    "Which team begins selected?"
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const answer = document.querySelectorAll(\".player\");\nconsole.log(answer.length);\nconsole.log(document.querySelector(\"li:nth-child(2)\").textContent);\nconsole.log(document.querySelector(\"input:checked\").value);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"When should the handler read the selected team?\", [\"Inside the click callback\", \"Only at page load\"], 0, \"The student can change teams before each click.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "2\nKabir\nBlue",
  "trial": "Try li:last-child instead of li:nth-child(2). Which name appears?",
  "why": "Ask a partner to predict all three results. Then change the class of the guest to player and run again.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-child",
  "quiz": true,
  "snippet": "const answer = document.querySelectorAll(\".player\");\nconsole.log(answer.length);\nconsole.log(document.querySelector(\"li:nth-child(2)\").textContent);\nconsole.log(document.querySelector(\"input:checked\").value);"
 },
 {
  "track": "js",
  "slide": 15,
  "id": "modern",
  "title": "Modern JavaScript",
  "group": "Modern JS & ES2026",
  "desc": "ES2026 is the 17th edition of the JavaScript language standard. First, use four earlier features that appear throughout the examples.",
  "parts": [
   [
    "=>",
    "An arrow function maps one player to a new value."
   ],
   [
    "?.",
    "Read a property only when its owner exists."
   ],
   [
    "??",
    "Use a default for null or undefined."
   ],
   [
    "...",
    "Spread the two names into a new list."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const players = [{ name: \"Asha\" }, {}];\nconst names = players.map(p => p?.name ?? \"Guest\");\nconst list = [...names, \"Kabir\"];\ndocument.querySelector(\"#msg\").textContent = list.join(\", \");\nconsole.log(list);\n\nconst register = setupQuiz();\n\ndocument.getElementById(\"join\").addEventListener(\"click\", () => {\n  const student = document.querySelector('#list [aria-pressed=\"true\"]');\n  const team = document.querySelector('input[name=\"team\"]:checked');\n  register(student, team?.value);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which one is a browser DOM API?\", [\"Math.sumPrecise\", \"document.querySelector\"], 1, \"The browser supplies document. The language standard defines Math.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "[\"Asha\",\"Guest\",\"Kabir\"]",
  "trial": "Give the second player the name Mira. The default disappears.",
  "why": "These are earlier language features. The next seven topics focus on ES2026. Each new method has a browser support check and a separate classroom example for older browsers.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining",
  "quiz": true,
  "snippet": "const players = [{ name: \"Asha\" }, {}];\nconst names = players.map(p => p?.name ?? \"Guest\");\nconst list = [...names, \"Kabir\"];\ndocument.querySelector(\"#msg\").textContent = list.join(\", \");\nconsole.log(list);"
 },
 {
  "track": "js",
  "slide": 16,
  "id": "map",
  "title": "Map.getOrInsert",
  "group": "Modern JS & ES2026",
  "desc": "getOrInsert creates a default entry only if a key is missing. push adds a name to the array that the method returns.",
  "parts": [
   [
    "Map",
    "A collection of keys and their values."
   ],
   [
    "getOrInsert",
    "Return an existing value or store the default."
   ],
   [
    "\"Quiz\"",
    "Use the event name as the key."
   ],
   [
    "[]",
    "An empty list for a new event."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "const events = new Map();\nevents.getOrInsert(\"Quiz\", []).push(\"Asha\");\nevents.getOrInsert(\"Quiz\", []).push(\"Kabir\");\n\nconsole.log(events.get(\"Quiz\"));\ndocument.querySelector(\"#result\").textContent =\n  events.get(\"Quiz\").join(\", \");",
  "out": "[\"Asha\",\"Kabir\"]",
  "trial": "Register Mira for the same event. What does the list contain?",
  "why": "getOrInsertComputed(key, callback) calculates the default only for missing keys. WeakMap offers both methods too, with its own key rules.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert",
  "alt": "const events = new Map();\nfor (const name of [\"Asha\", \"Kabir\"]) {\n  if (!events.has(\"Quiz\")) events.set(\"Quiz\", []);\n  events.get(\"Quiz\").push(name);\n}\nconsole.log(events.get(\"Quiz\"));\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "map"
 },
 {
  "track": "js",
  "slide": 17,
  "id": "iterator",
  "title": "Iterator.concat",
  "group": "Modern JS & ES2026",
  "desc": "Iterator.concat reads each source in turn. take(3) limits the result to three names. toArray collects them into an array.",
  "parts": [
   [
    "Iterator",
    "A sequence you can consume step by step."
   ],
   [
    "concat",
    "Read one iterable, then the next."
   ],
   [
    "take(3)",
    "Stop after three values."
   ],
   [
    "toArray",
    "Collect just those values."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "const online = [\"Asha\", \"Kabir\"];\nconst gate = [\"Mira\", \"Dev\"];\nconst queue = Iterator.concat(online, gate);\n\nconst seats = queue.take(3).toArray();\nconsole.log(seats);\ndocument.querySelector(\"#result\").textContent =\n  seats.join(\", \");",
  "out": "[\"Asha\",\"Kabir\",\"Mira\"]",
  "trial": "Try take(2) and then take(4). Who gets the last seat?",
  "why": "The combined iterator is lazy. Dev is not requested. Iterators are consumed, so make a new queue to start over.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat",
  "alt": "const online = [\"Asha\", \"Kabir\"];\nconst gate = [\"Mira\", \"Dev\"];\nconsole.log(online.concat(gate).slice(0, 3));\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "iter"
 },
 {
  "track": "js",
  "slide": 18,
  "id": "async",
  "title": "Array.fromAsync",
  "group": "Modern JS & ES2026",
  "desc": "An async generator produces values over time. Array.fromAsync returns a promise for the completed array. The module can use await.",
  "parts": [
   [
    "async function*",
    "Define a source that can produce values over time."
   ],
   [
    "yield",
    "Supply one name."
   ],
   [
    "Array.fromAsync",
    "Collect an iterable or array-like source in order."
   ],
   [
    "await",
    "Wait for the resulting promise."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "async function* scans() {\n  yield \"Asha\";\n  yield \"Kabir\";\n}\nconst names = await Array.fromAsync(scans());\nconsole.log(names);\ndocument.querySelector(\"#result\").textContent =\n  names.join(\", \");",
  "out": "[\"Asha\",\"Kabir\"]",
  "trial": "Add yield \"Mira\"; just after Kabir. Check the order.",
  "why": "Array.fromAsync can collect asynchronous data. The optional mapping function is also awaited. Only use it with a source that eventually finishes.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fromAsync",
  "alt": "async function* scans() {\n  yield \"Asha\";\n  yield \"Kabir\";\n}\nconst names = [];\nfor await (const x of scans()) names.push(x);\nconsole.log(names);\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "async"
 },
 {
  "track": "js",
  "slide": 19,
  "id": "json",
  "title": "JSON source text",
  "group": "Modern JS & ES2026",
  "desc": "The reviver runs during JSON parsing. For this single number, context.source holds the original digits. A string keeps the ticket ID intact.",
  "parts": [
   [
    "JSON.parse",
    "Read a JSON string."
   ],
   [
    "reviver",
    "Transform a value while parsing."
   ],
   [
    "context.source",
    "Read the original spelling of a primitive value."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "const text = \"9007199254740993\";\nconsole.log(JSON.parse(text));\nconst id = JSON.parse(text,\n  (key, value, context) => context.source\n);\n\nconsole.log(id);\ndocument.querySelector(\"#result\").textContent =\n  id;",
  "out": "9007199254740992\n9007199254740993",
  "trial": "Replace the long number with 123. Why do both lines now look identical?",
  "why": "The reviver receives source text for primitive values. Keeping the digits as a string preserves the ID. JSON.rawJSON and JSON.isRawJSON are related serialization APIs.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse",
  "alt": "const text = \"9007199254740993\";\nconsole.log(JSON.parse(text));\nconsole.log(text);\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "json"
 },
 {
  "track": "js",
  "slide": 20,
  "id": "bytes",
  "title": "Uint8Array conversions",
  "group": "Modern JS & ES2026",
  "desc": "Each pair of hexadecimal digits encodes a byte. fromHex reads the bytes and toBase64 represents them as text.",
  "parts": [
   [
    "Uint8Array",
    "A typed list of unsigned bytes."
   ],
   [
    "fromHex",
    "Decode two hexadecimal digits into each byte."
   ],
   [
    "toBase64",
    "Encode those bytes as Base64 text."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "const tag = Uint8Array.fromHex(\"4a53\");\n\nconsole.log([...tag]);\nconsole.log(tag.toBase64());\ndocument.querySelector(\"#result\").textContent =\n  tag.toBase64();",
  "out": "[74,83]\nSlM=",
  "trial": "Use \"4142\" instead of \"4a53\". The bytes now represent A and B.",
  "why": "4a represents 74 and 53 represents 83. The reverse methods include fromBase64 and toHex. setFromHex and setFromBase64 write into an existing array.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromHex",
  "alt": "const bytes = [74, 83];\nconsole.log(bytes);\nconsole.log(btoa(String.fromCharCode(...bytes)));\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "bytes"
 },
 {
  "track": "js",
  "slide": 21,
  "id": "error",
  "title": "Error.isError",
  "group": "Modern JS & ES2026",
  "desc": "Error.isError tests the value itself. A plain string can have the same message and still be a different type.",
  "parts": [
   [
    "Error",
    "A built-in type for failures."
   ],
   [
    "isError",
    "Check for an actual error object."
   ],
   [
    "\"Full\"",
    "A string by itself is just text."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "const results = [Error.isError(new Error(\"Full\")),\n  Error.isError(\"Full\")];\nconsole.log(results[0]);\nconsole.log(results[1]);\ndocument.querySelector(\"#result\").textContent =\n  results.join(\" then \");",
  "out": "true\nfalse",
  "trial": "Try new TypeError(\"Full\") instead. It is also an Error.",
  "why": "An error from another browser frame can fail a local instanceof Error check. Error.isError recognises actual errors across realms, including subclasses.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/isError",
  "alt": "console.log(new Error(\"Full\") instanceof Error);\nconsole.log(\"Full\" instanceof Error);\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "error"
 },
 {
  "track": "js",
  "slide": 22,
  "id": "sum",
  "title": "Math.sumPrecise",
  "group": "Modern JS & ES2026",
  "desc": "Ordinary addition can round intermediate results. Math.sumPrecise sums the stored numeric inputs before rounding the total.",
  "parts": [
   [
    "Math",
    "Built-in numeric operations."
   ],
   [
    "sumPrecise",
    "Sum an iterable of numbers with one final rounding step."
   ],
   [
    "[0.1, 0.2, 0.3]",
    "Three stored binary floating-point values."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "console.log(0.1 + 0.2 + 0.3);\nconsole.log(Math.sumPrecise([0.1, 0.2, 0.3]));\ndocument.querySelector(\"#result\").textContent =\n  Math.sumPrecise([0.1, 0.2, 0.3]);",
  "out": "0.6000000000000001\n0.6",
  "trial": "Compare the two methods with 1, 2 and 3. Both give 6.",
  "why": "This reduces intermediate rounding errors. Inputs such as 0.1 are still binary approximations. It does not provide exact decimal arithmetic.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise",
  "alt": "console.log(0.1 + 0.2 + 0.3);\n// Whole tenths work for this particular example.\nconsole.log((1 + 2 + 3) / 10);\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "sum"
 },
 {
  "track": "js",
  "slide": 22,
  "id": "seats",
  "title": "Seating challenge",
  "group": "Modern JS & ES2026",
  "desc": "drop(1) skips the first name, Asha. take(2) chooses the next two. This works because Asha is first in this example.",
  "parts": [
   [
    "concat",
    "Start with the online group, then the gate."
   ],
   [
    "drop(1)",
    "Skip the first person."
   ],
   [
    "take(2)",
    "Choose the next two."
   ],
   [
    "toArray",
    "Collect the answer."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<p id=\"result\">Waiting for the result</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n#result { background: #eef3ff; padding: 14px;\n  border-radius: 10px; overflow-wrap: anywhere }",
  "js": "const online = [\"Asha\", \"Kabir\"];\nconst gate = [\"Mira\", \"Dev\"];\nconst queue = Iterator.concat(online, gate);\n\nconst seats = queue.drop(1).take(2).toArray();\nconsole.log(seats);\ndocument.querySelector(\"#result\").textContent =\n  seats.join(\" + \");",
  "out": "[\"Kabir\",\"Mira\"]",
  "trial": "Reverse the queue order. Now the first name changes, so who gets skipped?",
  "why": "Challenge the class to reverse the groups and predict the new pair before running the code.",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat",
  "alt": "const online = [\"Asha\", \"Kabir\"];\nconst gate = [\"Mira\", \"Dev\"];\nconsole.log(online.concat(gate).slice(1, 3));\ndocument.querySelector(\"#result\").textContent = \"See the console below\";",
  "requires": "iter"
 },
 {
  "track": "jq",
  "slide": 1,
  "id": "start",
  "title": "Meet the profile card",
  "group": "jQuery essentials",
  "desc": "jQuery is a library written in JavaScript. Select the details paragraph, then toggle its visibility. Click twice to see both states.",
  "parts": [
   [
    "$",
    "Run the jQuery function."
   ],
   [
    "(\"#details\")",
    "Find the element with id details."
   ],
   [
    ".toggle()",
    "Switch between hiding it and showing it."
   ]
  ],
  "html": "<div class=\"profile\">\n  <h2>Student Profile</h2>\n  <p id=\"details\">Name: Alex | Course: CSE</p>\n  <button id=\"show\">Show / Hide Details</button>\n</div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n.profile { border: 1px solid #d5e0fb;\n  background: #f1f6ff; border-radius: 14px;\n  padding: 14px; max-width: 380px }\n#details { color: #254898 }\n\nbody { padding: 19px; background: #f5f4ff; }\n.profile {\n  display: grid;\n  place-items: center;\n  padding: 18px;\n  max-width: 480px;\n  margin: auto;\n  border-radius: 19px;\n  position:relative;\n  background: linear-gradient(#3732b0 68px, white 68px);\n  box-shadow: 0 8px 25px #19226712;\n  overflow:hidden;\n}\n.profile::before {\n  content:\"\";\n  border: 4px solid white;\n  background: #efe7ff var(--face) center / 88% no-repeat;\n  border-radius: 50%;\n  width: 78px; height: 78px;\n  margin: 0 auto 10px;\n}\n.profile h2 { margin: 0; font-size: 21px; letter-spacing: -.7px }\n.profile p { font-size: 15px; text-align: center; padding: 10px; border-radius: 9px }\n.profile #show { margin-top: 12px; padding: 10px 16px; background: #493bda; font-size: 14px; border-radius: 11px; transition: transform .25s }\n.profile #show:hover { transform: translateY(-2px) }\n@media (prefers-reduced-motion: no-preference) {\n  .profile:has(#details[style*=\"none\"])::before { animation: nod .46s }\n  #details { animation: pop .38s ease-out }\n}\n@keyframes pop { from { opacity: 0; transform: translateY(-8px) } }\n@keyframes nod { 50% { transform: rotate(10deg) scale(1.12) } }\n:root { --face: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23f5d6ff%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23a16bf6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%236038b2%22%20opacity%3D%22.17%22%2F%3E%3Cellipse%20cx%3D%2237%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%28-24%2037%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%2824%2065%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%236038b2%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\") }\n\n",
  "js": "$(\"#show\").on(\"click\", function () {\n  $(\"#details\").toggle();\n  console.log($(\"#details\").is(\":visible\"));\n});",
  "out": "First click hides the details and prints false. Next click prints true.",
  "trial": "Replace .toggle() with .hide(). What happens on the second click?",
  "why": "The $ function finds an element using a selector. The .on() method listens for a click, and .toggle() changes whether you can see the details. Alex’s profile stays on the page.",
  "url": "https://api.jquery.com/toggle/"
 },
 {
  "track": "jq",
  "slide": 2,
  "id": "plan",
  "title": "Select and act",
  "group": "jQuery essentials",
  "desc": "A jQuery expression can select several elements, change them together and return the selection for the next method.",
  "parts": [
   [
    "$",
    "Call jQuery."
   ],
   [
    "(\".profile\")",
    "Select the card by class."
   ],
   [
    ".find(\"p\")",
    "Look inside the card."
   ],
   [
    ".addClass(\"hit\")",
    "Highlight the paragraph."
   ]
  ],
  "html": "<div class=\"profile\">\n  <h2>Student Profile</h2>\n  <p id=\"details\">Name: Alex | Course: CSE</p>\n</div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n.profile { border: 1px solid #d5e0fb;\n  background: #f1f6ff; border-radius: 14px;\n  padding: 14px; max-width: 380px }\n#details { color: #254898 }\n\nbody { padding: 19px; background: #f5f4ff; }\n.profile {\n  display: grid;\n  place-items: center;\n  padding: 18px;\n  max-width: 480px;\n  margin: auto;\n  border-radius: 19px;\n  position:relative;\n  background: linear-gradient(#3732b0 68px, white 68px);\n  box-shadow: 0 8px 25px #19226712;\n  overflow:hidden;\n}\n.profile::before {\n  content:\"\";\n  border: 4px solid white;\n  background: #efe7ff var(--face) center / 88% no-repeat;\n  border-radius: 50%;\n  width: 78px; height: 78px;\n  margin: 0 auto 10px;\n}\n.profile h2 { margin: 0; font-size: 21px; letter-spacing: -.7px }\n.profile p { font-size: 15px; text-align: center; padding: 10px; border-radius: 9px }\n.profile #show { margin-top: 12px; padding: 10px 16px; background: #493bda; font-size: 14px; border-radius: 11px; transition: transform .25s }\n.profile #show:hover { transform: translateY(-2px) }\n@media (prefers-reduced-motion: no-preference) {\n  .profile:has(#details[style*=\"none\"])::before { animation: nod .46s }\n  #details { animation: pop .38s ease-out }\n}\n@keyframes pop { from { opacity: 0; transform: translateY(-8px) } }\n@keyframes nod { 50% { transform: rotate(10deg) scale(1.12) } }\n:root { --face: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23f5d6ff%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23a16bf6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%236038b2%22%20opacity%3D%22.17%22%2F%3E%3Cellipse%20cx%3D%2237%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%28-24%2037%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%2824%2065%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%236038b2%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\") }\n\n",
  "js": "const card = $(\".profile\");\ncard.find(\"p\").addClass(\"hit\");\nconsole.log(card.find(\"p\").length);",
  "out": "Alex’s details are highlighted. The console shows 1.",
  "trial": "Use find(\"h2\") to highlight the title.",
  "why": "A selector identifies the target. The action is what happens to it. The .length property tells us how many matches we found.",
  "url": "https://api.jquery.com/find/"
 },
 {
  "track": "jq",
  "slide": 3,
  "id": "library",
  "title": "What is jQuery?",
  "group": "jQuery essentials",
  "desc": "jQuery is a JavaScript library. Its functions help you search the DOM, handle events, animate elements and request data.",
  "parts": [
   [
    "$",
    "The usual short name for jQuery."
   ],
   [
    "(\"p\")",
    "Wrap all paragraph matches in a jQuery object."
   ],
   [
    "[0]",
    "Read the first underlying DOM element."
   ]
  ],
  "html": "<h2>Student Profile</h2>\n<p>Alex</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "const wrapped = $(\"p\");\nconst plain = document.querySelector(\"p\");\nconsole.log($.fn.jquery);\nconsole.log(wrapped[0] === plain);\nwrapped.text(\"Alex · CSE\");",
  "out": "3.6.1\ntrue",
  "trial": "Change the selector in both lines to h2. Which element gets updated?",
  "why": "The browser already provides document.querySelector. The jQuery function comes from a library file. The wrapper offers methods like .text().",
  "url": "https://api.jquery.com/jQuery/"
 },
 {
  "track": "jq",
  "slide": 4,
  "id": "syntax",
  "title": "Actions and events",
  "group": "jQuery essentials",
  "desc": "In $(selector).action(), replace action with a method such as hide. Use .on() to choose when it runs.",
  "parts": [
   [
    "$",
    "Access the library."
   ],
   [
    "(\"#run\")",
    "Find the button."
   ],
   [
    ".on(\"click\", …)",
    "Register a click handler."
   ],
   [
    ".hide()",
    "Hide each selected paragraph."
   ]
  ],
  "html": "<p>First paragraph</p>\n<p>Second paragraph</p>\n<button id=\"run\">Hide text</button>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"#run\").on(\"click\", function () {\n  $(\"p\").hide();\n  console.log($(\"p\").length);\n});",
  "out": "Click Hide text. Both paragraphs disappear. The count remains 2.",
  "trial": "Replace hide with toggle. Click twice.",
  "why": "A hidden node still exists in the DOM. A removed node no longer matches a document query.",
  "url": "https://api.jquery.com/on/"
 },
 {
  "track": "jq",
  "slide": 5,
  "id": "ready",
  "title": "Load jQuery and wait",
  "group": "jQuery essentials",
  "desc": "Load jQuery before your own script. This lab includes a local copy. The original presentation loads 3.7.1 from code.jquery.com.",
  "parts": [
   [
    "$(",
    "Call jQuery."
   ],
   [
    "function ()",
    "A function passed to $ is the ready handler."
   ],
   [
    "{ … }",
    "Run these statements once the DOM can be used."
   ]
  ],
  "html": "<h2 id=\"heading\">Hello jQuery</h2>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(function () {\n  $(\"#heading\").css(\"color\", \"teal\");\n  console.log(\"Ready\", $.fn.jquery);\n});",
  "out": "The heading turns teal. The console prints Ready 3.6.1.",
  "trial": "Change teal to purple. Save a complete HTML file to test it offline.",
  "why": "The shorthand $(function () { … }) performs the job of $(document).ready(handler). A separate CDN setup needs a connection. This runner deliberately keeps external requests off.",
  "url": "https://api.jquery.com/ready/"
 },
 {
  "track": "jq",
  "slide": 6,
  "id": "rules",
  "title": "Reading a selector",
  "group": "Selecting elements",
  "desc": "jQuery accepts CSS selectors and additional jQuery filters. An empty set has length zero. Most setters on it simply do nothing.",
  "parts": [
   [
    "#box",
    "An id matches one intended element."
   ],
   [
    ".note",
    "A class may be shared."
   ],
   [
    "p",
    "The tag p selects every paragraph."
   ]
  ],
  "html": "<h2 id=\"box\">Profile</h2>\n<p class=\"note\">Alex</p>\n<p>CSE</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"#box\").css(\"color\", \"teal\");\n$(\".note\").addClass(\"hit\");\nconsole.log($(\"p\").length);\nconsole.log($(\".missing\").length);",
  "out": "2\n0",
  "trial": "Remove the dot in .note. Does the yellow highlight remain?",
  "why": "A dot identifies a class. Without it, note means a tag named note.",
  "url": "https://api.jquery.com/category/selectors/"
 },
 {
  "track": "jq",
  "slide": 7,
  "id": "tag",
  "title": "Element selector",
  "group": "Selecting elements",
  "desc": "A tag selector finds every element with that tag name. Press Apply to change both paragraphs.",
  "parts": [
   [
    "p",
    "All paragraphs on the page."
   ],
   [
    ".css",
    "Set a CSS property on every match."
   ],
   [
    "\"blue\"",
    "The new value of the color property."
   ]
  ],
  "html": "<p>First paragraph</p>\n<p>Second paragraph</p>\n<button id=\"run\">Apply</button>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"#run\").on(\"click\", function () {\n  $(\"p\").css(\"color\", \"blue\");\n  console.log($(\"p\").length);\n});",
  "out": "After Apply, both paragraphs turn blue and the count is 2.",
  "trial": "Select button instead of p in the styling line. Try a yellow text colour.",
  "why": "The click target and the styling targets can be different. One listener can update many elements.",
  "url": "https://api.jquery.com/element-selector/"
 },
 {
  "track": "jq",
  "slide": 8,
  "id": "id",
  "title": "ID selector",
  "group": "Selecting elements",
  "desc": "Use a hash and a unique id to change one element. Press Change heading to replace Welcome.",
  "parts": [
   [
    "#",
    "CSS syntax for an ID."
   ],
   [
    "title",
    "Match the id value title."
   ],
   [
    ".text()",
    "Replace the content with plain text."
   ]
  ],
  "html": "<h2 id=\"title\">Welcome</h2>\n<button id=\"change\">Change heading</button>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"#change\").on(\"click\", function () {\n  $(\"#title\").text(\"Heading changed!\");\n  console.log($(\"#title\").text());\n});",
  "out": "Click the button to see Heading changed!",
  "trial": "Change #title to .title. Why does the text stay the same?",
  "why": "An ID should be unique in the document. getElementById uses the plain value while jQuery uses a CSS selector.",
  "url": "https://api.jquery.com/id-selector/"
 },
 {
  "track": "jq",
  "slide": 9,
  "id": "class",
  "title": "Class selector",
  "group": "Selecting elements",
  "desc": "A class selector chooses all elements that share a class. Click Highlight and watch both messages.",
  "parts": [
   [
    ".",
    "Introduce a class name."
   ],
   [
    "info",
    "The shared class."
   ],
   [
    ".css()",
    "Assign a style to all matches."
   ]
  ],
  "html": "<p class=\"info\">First message</p>\n<p class=\"info\">Second message</p>\n<button id=\"style\">Highlight</button>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"#style\").on(\"click\", function () {\n  $(\".info\").css(\"background-color\", \"yellow\");\n  console.log($(\".info\").length);\n});",
  "out": "Click Highlight to colour both messages yellow.",
  "trial": "Remove class=\"info\" from the second paragraph. Run and click again.",
  "why": "One HTML element can have several classes. The class only needs to be one of the tokens in its class attribute.",
  "url": "https://api.jquery.com/class-selector/"
 },
 {
  "track": "jq",
  "slide": 10,
  "id": "groups",
  "title": "Universal and group selectors",
  "group": "Selecting elements",
  "desc": "An asterisk selects every element in scope. A comma joins alternatives. Watch which elements change colour.",
  "parts": [
   [
    "*",
    "Every element in the scope."
   ],
   [
    "h1",
    "Select the heading."
   ],
   [
    ",",
    "Include either pattern."
   ],
   [
    "p",
    "Also select paragraphs."
   ]
  ],
  "html": "<main>\n  <h1>Student Profile</h1>\n  <p>Alex</p>\n  <small>CSE</small>\n</main>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"main *\").css(\"font-family\", \"Georgia\");\n$(\"h1, p\").css(\"color\", \"green\");\nconsole.log($(\"main *\").length, $(\"h1, p\").length);",
  "out": "Three elements use the font. Two turn green.",
  "trial": "Add small to the comma list. All three turn green.",
  "why": "The plain $(\"*\") selection can include the entire document. Scoping it to main keeps the example focused.",
  "url": "https://api.jquery.com/multiple-selector/"
 },
 {
  "track": "jq",
  "slide": 11,
  "id": "contains",
  "title": "Attributes and text",
  "group": "Selecting elements",
  "desc": "An attribute filter tests markup. The jQuery :contains() filter checks for a case-sensitive substring in the element’s text, including descendants.",
  "parts": [
   [
    "[type=text]",
    "Test the input type attribute."
   ],
   [
    "p",
    "Look only at paragraphs."
   ],
   [
    ":contains(\"Hello\")",
    "Match this exact capitalisation anywhere in the text."
   ]
  ],
  "html": "<input type=\"text\" value=\"Alex\">\n<p>Hello Alex</p>\n<p>hello again</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"input[type='text']\").css(\"border\", \"2px solid teal\");\nconst words = $(\"p:contains('Hello')\");\nwords.css(\"color\", \"red\");\nconsole.log(words.text());",
  "out": "The input has a teal border. Only Hello Alex turns red.",
  "trial": "Change Hello to hello in the selector. Which line changes now?",
  "why": "Native querySelector does not recognise :contains(). A native alternative can filter paragraphs by textContent.includes().",
  "url": "https://api.jquery.com/contains-selector/"
 },
 {
  "track": "jq",
  "slide": 12,
  "id": "filters",
  "title": "Position filters",
  "group": "Filters & traversal",
  "desc": "first, last and eq select positions within the current set. Even and odd use zero-based indexes, so the first item is even.",
  "parts": [
   [
    ".first()",
    "The item at index 0."
   ],
   [
    ".last()",
    "The final item."
   ],
   [
    ".eq(1)",
    "The second item."
   ],
   [
    ".even()",
    "Indexes 0, 2 and so on."
   ],
   [
    ".odd()",
    "Indexes 1, 3 and so on."
   ]
  ],
  "html": "<ul>\n  <li>Apple</li>\n  <li>Banana</li>\n  <li>Mango</li>\n  <li>Grapes</li>\n</ul>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "const items = $(\"li\");\nitems.first().css(\"color\", \"green\");\nitems.eq(1).css(\"font-weight\", \"bold\");\nitems.even().addClass(\"hit\");\nconsole.log(items.last().text());\nconsole.log(items.odd().map((i, e) => e.textContent).get());",
  "out": "Grapes\n[\"Banana\",\"Grapes\"]",
  "trial": "Try .eq(-1) instead of .eq(1) to select the last item.",
  "why": "The older selectors :first, :last, :eq(), :even and :odd are deprecated in jQuery 3.x. Use the corresponding methods. CSS :nth-child(1) counts from one.",
  "url": "https://api.jquery.com/eq/"
 },
 {
  "track": "jq",
  "slide": 12,
  "id": "legacy",
  "title": "Legacy filter syntax",
  "group": "Filters & traversal",
  "desc": "Run the five positional selectors from the slide in jQuery 3.6.1. They are included here to help you read older examples.",
  "parts": [
   [
    "li:first",
    "The first item in the matched set."
   ],
   [
    "li:eq(1)",
    "The second item."
   ],
   [
    "li:odd",
    "Items at zero-based odd indexes."
   ]
  ],
  "html": "<ul>\n  <li>Apple</li>\n  <li>Banana</li>\n  <li>Mango</li>\n  <li>Grapes</li>\n</ul>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "for (const s of [\"li:first\", \"li:last\", \"li:eq(1)\",\n                 \"li:even\", \"li:odd\"]) {\n  console.log(s, $(s).map((i, el) => el.textContent).get());\n}",
  "out": "Apple, Grapes, Banana, then Apple with Mango and Banana with Grapes.",
  "trial": "Compare $(\"li:eq(1)\") with $(\"li\").eq(1). Log their .text() results.",
  "why": "These jQuery extensions do not work in native querySelectorAll. Prefer the methods in new code.",
  "url": "https://api.jquery.com/category/deprecated/deprecated-3.4/"
 },
 {
  "track": "jq",
  "slide": 13,
  "id": "forms",
  "title": "Forms and states",
  "group": "Filters & traversal",
  "desc": "Select a course, choose whether to agree and press Check. The handler reads the controls at that moment.",
  "parts": [
   [
    ":input",
    "Inputs, textareas, selects and buttons."
   ],
   [
    ":checked",
    "Checked boxes, radios and selected options."
   ],
   [
    ":selected",
    "Selected options inside a select."
   ],
   [
    ".is()",
    "Return true if any match satisfies the rule."
   ]
  ],
  "html": "<label><input type=\"checkbox\" id=\"agree\"> I agree</label>\n<select id=\"course\">\n  <option>CSE</option><option>IT</option>\n</select>\n<button id=\"check\">Check</button>\n<p id=\"reply\">Waiting</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"#check\").on(\"click\", function () {\n  const yes = $(\"#agree\").is(\":checked\");\n  const course = $(\"option:selected\").text();\n  $(\"#reply\").text(course + (yes ? \" confirmed\" : \" pending\"));\n  console.log($(\":input\").length, yes, course);\n});",
  "out": "Choose IT, tick I agree and click Check. You see IT confirmed and 3 true IT.",
  "trial": "Try the same selection with I agree unchecked.",
  "why": "The jQuery :input selector includes the select and button. A plain input tag selector would find only the checkbox here.",
  "url": "https://api.jquery.com/input-selector/"
 },
 {
  "track": "jq",
  "slide": 13,
  "id": "prop",
  "title": "Attributes vs properties",
  "group": "Filters & traversal",
  "desc": "The checked attribute describes the initial checkbox setting. The checked property gives its current state. Toggle the box and press Check.",
  "parts": [
   [
    "attr",
    "Read the markup attribute."
   ],
   [
    "prop",
    "Read the live DOM property."
   ],
   [
    "val",
    "Read the current selected value."
   ]
  ],
  "html": "<label><input type=\"checkbox\" id=\"agree\" checked> I agree</label>\n<select id=\"course\">\n  <option>CSE</option><option>IT</option>\n</select>\n<button id=\"check\">Check</button>\n<p id=\"reply\">Waiting</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "$(\"#check\").on(\"click\", () => {\n  const box = $(\"#agree\");\n  console.log(box.attr(\"checked\"), box.prop(\"checked\"));\n  $(\"#reply\").text($(\"#course\").val());\n});",
  "out": "Untick and press Check. The attribute stays checked. The property becomes false.",
  "trial": "Remove checked from the HTML and repeat. The attribute now reads undefined.",
  "why": "Use .prop(\"checked\") or .is(\":checked\") when you want the current state.",
  "url": "https://api.jquery.com/prop/"
 },
 {
  "track": "jq",
  "slide": 14,
  "id": "relations",
  "title": "Hierarchy selectors",
  "group": "Filters & traversal",
  "desc": "Relationships narrow a selector. Compare all nested paragraphs with direct children and later siblings.",
  "parts": [
   [
    "space",
    "Search at any depth below the first element."
   ],
   [
    ">",
    "One level down."
   ],
   [
    "+",
    "The next element sibling."
   ],
   [
    "~",
    "All matching siblings after the first element."
   ]
  ],
  "html": "<div id=\"box\">\n  <h2>Profile</h2>\n  <p>Alex</p>\n  <section><p>CSE</p></section>\n  <p>Year 2</p>\n</div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "for (const s of [\"div p\", \"div > p\", \"h2 + p\", \"h2 ~ p\"]) {\n  console.log(s, $(s).length);\n}\n$(\"div > p\").addClass(\"hit\");",
  "out": "div p 3\ndiv > p 2\nh2 + p 1\nh2 ~ p 2",
  "trial": "Move the CSE paragraph out of section. Predict the new numbers.",
  "why": "The section puts CSE one level deeper. It remains a descendant of div, but it is not a sibling of h2.",
  "url": "https://api.jquery.com/category/selectors/hierarchy-selectors/"
 },
 {
  "track": "jq",
  "slide": 14,
  "id": "traversal",
  "title": "Traversal and filtering",
  "group": "Filters & traversal",
  "desc": "Traversal changes where you search. Filtering keeps a subset of elements you already have.",
  "parts": [
   [
    ".find()",
    "Search all descendants."
   ],
   [
    ".children()",
    "Search direct children."
   ],
   [
    ".filter()",
    "Keep members satisfying a condition."
   ],
   [
    ".closest()",
    "Search the current node and its ancestors."
   ]
  ],
  "html": "<div id=\"box\">\n  <h2>Profile</h2>\n  <p>Alex</p>\n  <section><p>CSE</p></section>\n  <p>Year 2</p>\n</div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "const box = $(\"#box\");\nconsole.log(box.find(\"p\").length);\nconsole.log(box.children(\"p\").length);\nbox.find(\"p\").filter(\":contains(CSE)\").addClass(\"hit\");\nconsole.log($(\".hit\").closest(\"section\").length);",
  "out": "3\n2\n1",
  "trial": "Replace .find(\"p\").filter with .children(\"p\").filter. No match remains.",
  "why": "Calling .filter(\"p\") directly on box would test whether the div itself is a paragraph.",
  "url": "https://api.jquery.com/find/"
 },
 {
  "track": "jq",
  "slide": 15,
  "id": "profile",
  "title": "Interactive profile",
  "group": "Build a profile",
  "desc": "The class .profile identifies a card. A tag selects its heading. The ID #details targets the one paragraph the button can hide.",
  "parts": [
   [
    ".profile",
    "Find the card."
   ],
   [
    "h2",
    "Style the heading inside it."
   ],
   [
    "#show",
    "Listen to the button."
   ],
   [
    "#details",
    "Toggle this paragraph only."
   ]
  ],
  "html": "<div class=\"profile\">\n  <h2>Student Profile</h2>\n  <p id=\"details\">Name: Alex | Course: CSE</p>\n  <button id=\"show\">Show / Hide Details</button>\n</div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n.profile { border: 1px solid #d5e0fb;\n  background: #f1f6ff; border-radius: 14px;\n  padding: 14px; max-width: 380px }\n#details { color: #254898 }\n\nbody { padding: 19px; background: #f5f4ff; }\n.profile {\n  display: grid;\n  place-items: center;\n  padding: 18px;\n  max-width: 480px;\n  margin: auto;\n  border-radius: 19px;\n  position:relative;\n  background: linear-gradient(#3732b0 68px, white 68px);\n  box-shadow: 0 8px 25px #19226712;\n  overflow:hidden;\n}\n.profile::before {\n  content:\"\";\n  border: 4px solid white;\n  background: #efe7ff var(--face) center / 88% no-repeat;\n  border-radius: 50%;\n  width: 78px; height: 78px;\n  margin: 0 auto 10px;\n}\n.profile h2 { margin: 0; font-size: 21px; letter-spacing: -.7px }\n.profile p { font-size: 15px; text-align: center; padding: 10px; border-radius: 9px }\n.profile #show { margin-top: 12px; padding: 10px 16px; background: #493bda; font-size: 14px; border-radius: 11px; transition: transform .25s }\n.profile #show:hover { transform: translateY(-2px) }\n@media (prefers-reduced-motion: no-preference) {\n  .profile:has(#details[style*=\"none\"])::before { animation: nod .46s }\n  #details { animation: pop .38s ease-out }\n}\n@keyframes pop { from { opacity: 0; transform: translateY(-8px) } }\n@keyframes nod { 50% { transform: rotate(10deg) scale(1.12) } }\n:root { --face: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23f5d6ff%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23a16bf6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%236038b2%22%20opacity%3D%22.17%22%2F%3E%3Cellipse%20cx%3D%2237%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%28-24%2037%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%2824%2065%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%236038b2%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\") }\n\n",
  "js": "$(\".profile h2\").css(\"color\", \"#2151cd\");\n$(\"#show\").on(\"click\", function () {\n  $(\"#details\").toggle();\n  console.log($(\"#details\").is(\":visible\"));\n});",
  "out": "Click twice. The paragraph disappears and then returns.",
  "trial": "Change .toggle() to .fadeToggle(350). Click after each animation finishes.",
  "why": "A reusable class styles the whole component. Unique IDs keep the event and its target unambiguous in this single card.",
  "url": "https://api.jquery.com/toggle/"
 },
 {
  "track": "jq",
  "slide": 16,
  "id": "build",
  "title": "Complete profile code",
  "group": "Build a profile",
  "desc": "The ready handler runs after the DOM is available. The click handler runs later, once for each activation.",
  "parts": [
   [
    "$(function …)",
    "Wait for the DOM."
   ],
   [
    ".on()",
    "Attach one event handler."
   ],
   [
    ".toggle()",
    "Switch the paragraph’s visibility."
   ]
  ],
  "html": "<div class=\"profile\">\n  <h2>Student Profile</h2>\n  <p id=\"details\">Name: Alex | Course: CSE</p>\n  <button id=\"show\">Show / Hide Details</button>\n</div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n.profile { border: 1px solid #d5e0fb;\n  background: #f1f6ff; border-radius: 14px;\n  padding: 14px; max-width: 380px }\n#details { color: #254898 }\n\nbody { padding: 19px; background: #f5f4ff; }\n.profile {\n  display: grid;\n  place-items: center;\n  padding: 18px;\n  max-width: 480px;\n  margin: auto;\n  border-radius: 19px;\n  position:relative;\n  background: linear-gradient(#3732b0 68px, white 68px);\n  box-shadow: 0 8px 25px #19226712;\n  overflow:hidden;\n}\n.profile::before {\n  content:\"\";\n  border: 4px solid white;\n  background: #efe7ff var(--face) center / 88% no-repeat;\n  border-radius: 50%;\n  width: 78px; height: 78px;\n  margin: 0 auto 10px;\n}\n.profile h2 { margin: 0; font-size: 21px; letter-spacing: -.7px }\n.profile p { font-size: 15px; text-align: center; padding: 10px; border-radius: 9px }\n.profile #show { margin-top: 12px; padding: 10px 16px; background: #493bda; font-size: 14px; border-radius: 11px; transition: transform .25s }\n.profile #show:hover { transform: translateY(-2px) }\n@media (prefers-reduced-motion: no-preference) {\n  .profile:has(#details[style*=\"none\"])::before { animation: nod .46s }\n  #details { animation: pop .38s ease-out }\n}\n@keyframes pop { from { opacity: 0; transform: translateY(-8px) } }\n@keyframes nod { 50% { transform: rotate(10deg) scale(1.12) } }\n:root { --face: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23f5d6ff%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23a16bf6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%236038b2%22%20opacity%3D%22.17%22%2F%3E%3Cellipse%20cx%3D%2237%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%28-24%2037%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%2824%2065%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%236038b2%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\") }\n\n",
  "js": "$(function () {\n  $(\"#show\").on(\"click\", function () {\n    $(\"#details\").toggle();\n    console.log(\"Visible\", $(\"#details\").is(\":visible\"));\n  });\n});",
  "out": "The first click prints Visible false. The second prints Visible true.",
  "trial": "Open HTML and change Alex to your name. Run and download the working page.",
  "why": "The complete download includes the HTML, CSS, a local jQuery copy and your edited JavaScript. You can open that file without a CDN.",
  "url": "https://api.jquery.com/ready/"
 },
 {
  "track": "jq",
  "slide": 16,
  "id": "effects",
  "title": "Slide and fade effects",
  "group": "Build a profile",
  "desc": "Effects animate a visibility change. Choose slideToggle to change height or fadeToggle to change opacity.",
  "parts": [
   [
    ".stop(true, true)",
    "Clear queued animations and finish the current one."
   ],
   [
    ".slideToggle",
    "Animate the open or closed height."
   ],
   [
    "350",
    "Duration in milliseconds."
   ]
  ],
  "html": "<div class=\"profile\">\n  <h2>Student Profile</h2>\n  <p id=\"details\">Name: Alex | Course: CSE</p>\n  <button id=\"show\">Show / Hide Details</button>\n</div>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n.profile { border: 1px solid #d5e0fb;\n  background: #f1f6ff; border-radius: 14px;\n  padding: 14px; max-width: 380px }\n#details { color: #254898 }\n\nbody { padding: 19px; background: #f5f4ff; }\n.profile {\n  display: grid;\n  place-items: center;\n  padding: 18px;\n  max-width: 480px;\n  margin: auto;\n  border-radius: 19px;\n  position:relative;\n  background: linear-gradient(#3732b0 68px, white 68px);\n  box-shadow: 0 8px 25px #19226712;\n  overflow:hidden;\n}\n.profile::before {\n  content:\"\";\n  border: 4px solid white;\n  background: #efe7ff var(--face) center / 88% no-repeat;\n  border-radius: 50%;\n  width: 78px; height: 78px;\n  margin: 0 auto 10px;\n}\n.profile h2 { margin: 0; font-size: 21px; letter-spacing: -.7px }\n.profile p { font-size: 15px; text-align: center; padding: 10px; border-radius: 9px }\n.profile #show { margin-top: 12px; padding: 10px 16px; background: #493bda; font-size: 14px; border-radius: 11px; transition: transform .25s }\n.profile #show:hover { transform: translateY(-2px) }\n@media (prefers-reduced-motion: no-preference) {\n  .profile:has(#details[style*=\"none\"])::before { animation: nod .46s }\n  #details { animation: pop .38s ease-out }\n}\n@keyframes pop { from { opacity: 0; transform: translateY(-8px) } }\n@keyframes nod { 50% { transform: rotate(10deg) scale(1.12) } }\n:root { --face: url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20100%20100%22%3E%3Cdefs%3E%3CradialGradient%20id%3D%22b%22%20cx%3D%22.33%22%20cy%3D%22.2%22%20r%3D%22.83%22%3E%3Cstop%20stop-color%3D%22%23f5d6ff%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%22.84%22%20stop-color%3D%22%23a16bf6%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%22p%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23cda6fc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%236038b2%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22eye%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23343466%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%230a172c%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2288%22%20rx%3D%2232%22%20ry%3D%226%22%20fill%3D%22%236038b2%22%20opacity%3D%22.17%22%2F%3E%3Cellipse%20cx%3D%2237%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%28-24%2037%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2221%22%20rx%3D%2211%22%20ry%3D%2218%22%20transform%3D%22rotate%2824%2065%2021%29%22%20fill%3D%22url%28%23b%29%22%2F%3E%3Crect%20x%3D%2210%22%20y%3D%2224%22%20rx%3D%2224%22%20width%3D%2280%22%20height%3D%2262%22%20fill%3D%22url%28%23b%29%22%20stroke%3D%22%236038b2%22%20stroke-width%3D%221.5%22%2F%3E%3Cpath%20d%3D%22M22%2036Q26%2029%2039%2029H54%22%20stroke%3D%22white%22%20stroke-opacity%3D%22.61%22%20stroke-width%3D%223%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cellipse%20cx%3D%2250%22%20cy%3D%2259%22%20rx%3D%2231%22%20ry%3D%2221%22%20fill%3D%22%23fff6eb%22%2F%3E%3Cg%20fill%3D%22url%28%23eye%29%22%3E%3Cellipse%20cx%3D%2235%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3Cellipse%20cx%3D%2265%22%20cy%3D%2255%22%20rx%3D%224%22%20ry%3D%226.5%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23fa8e90%22%20opacity%3D%22.7%22%3E%3Cellipse%20cx%3D%2229%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3Cellipse%20cx%3D%2271%22%20cy%3D%2263%22%20rx%3D%226%22%20ry%3D%223%22%2F%3E%3C%2Fg%3E%3Cpath%20stroke%3D%22%23281f49%22%20fill%3D%22none%22%20d%3D%22M43%2061q7%2010%2014%200%22%20stroke-linecap%3D%22round%22%20stroke-width%3D%223%22%2F%3E%3C%2Fsvg%3E\") }\n\n",
  "js": "$(\"#show\").on(\"click\", () => {\n  const ms = matchMedia(\"(prefers-reduced-motion: reduce)\").matches ? 0 : 350;\n  $(\"#details\").stop(true, true).slideToggle(ms);\n});",
  "out": "Press the button to slide the details closed or open.",
  "trial": "Replace slideToggle with fadeToggle. Watch the difference.",
  "why": "The duration becomes zero if the device requests reduced motion. The button stays on screen throughout.",
  "url": "https://api.jquery.com/slideToggle/"
 },
 {
  "track": "jq",
  "slide": 16,
  "id": "text",
  "title": "Text and HTML",
  "group": "Build a profile",
  "desc": "text inserts literal text. html parses a string as markup. This example uses a fixed, trusted string.",
  "parts": [
   [
    "text",
    "Show the angle brackets as text."
   ],
   [
    "html",
    "Make a strong element from trusted markup."
   ]
  ],
  "html": "<p id=\"literal\"></p>\n<p id=\"markup\"></p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "const label = \"<strong>Alex</strong>\";\n$(\"#literal\").text(label);\n$(\"#markup\").html(label);\nconsole.log($(\"strong\").length);",
  "out": "The first line shows the tags. The second shows Alex in bold. One strong element exists.",
  "trial": "Try <em>Alex</em> instead. How many strong elements remain?",
  "why": "Use text for names and other untrusted inputs. Only parse markup whose origin and contents you control.",
  "url": "https://api.jquery.com/text/"
 },
 {
  "track": "jq",
  "slide": 16,
  "id": "ajax",
  "title": "AJAX with local JSON",
  "group": "Build a profile",
  "desc": "AJAX loads data asynchronously. Here a browser-created Blob supplies a tiny JSON file, so the class needs no server.",
  "parts": [
   [
    "Blob",
    "Hold a small JSON document in memory."
   ],
   [
    "$.getJSON",
    "Request the data and parse it."
   ],
   [
    ".done",
    "Use the result after it arrives."
   ],
   [
    ".fail",
    "Handle an unreadable response."
   ]
  ],
  "html": "<h2>Student Profile</h2>\n<p id=\"details\">Loading…</p>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\n",
  "js": "const data = JSON.stringify({ name: \"Alex\", course: \"CSE\" });\nconst file = new Blob([data], { type: \"application/json\" });\nconst url = URL.createObjectURL(file);\n$.getJSON(url)\n  .done(student => {\n    $(\"#details\").text(student.name + \" · \" + student.course);\n    console.log(student.name);\n  })\n  .fail((xhr, state) => {\n    $(\"#details\").text(\"Could not read JSON\");\n    console.error(state);\n  })\n  .always(() => URL.revokeObjectURL(url));",
  "out": "Alex · CSE appears after the request. The console shows Alex.",
  "trial": "Replace the first line with const data = \"invalid\"; and run. The failure handler displays an error.",
  "why": "A real application may request a server URL. This isolated runner permits local data and Blob URLs only. The object URL is released when the request ends.",
  "url": "https://api.jquery.com/jQuery.getJSON/"
 },
 {
  "track": "jq",
  "slide": 17,
  "id": "recap",
  "title": "Selector recap",
  "group": "Practice & recap",
  "desc": "Pick a rule and count the elements before changing them. Scope the wildcard to main so it counts only the quiz content.",
  "parts": [
   [
    "li",
    "The three list items."
   ],
   [
    "#title",
    "The quiz heading."
   ],
   [
    ".player",
    "Two players."
   ],
   [
    "li:first-child",
    "The first child if it is a list item."
   ]
  ],
  "html": "<main id=\"quiz\">\n  <h1 id=\"title\">College Quiz</h1>\n  <ul id=\"list\">\n    <li class=\"player\">Asha</li>\n    <li class=\"player\">Kabir</li>\n    <li class=\"guest\">Mira</li>\n  </ul>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Blue\" checked> Blue</label>\n  <label><input type=\"radio\" name=\"team\"\n    value=\"Red\"> Red</label>\n  <button type=\"button\" id=\"join\">Join</button>\n  <p id=\"msg\" role=\"status\">Choose a student to get started.</p>\n</main>",
  "js": "const rules = [\"li\", \"#title\", \".player\", \"main *\",\n  \"h1, li\", \"input[name=team]\", \"ul > li\", \"li:first-child\"];\nfor (const rule of rules) {\n  console.log(rule, $(rule).length);\n}\n$(\"li\").first().addClass(\"hit\");\n\nconst register = setupQuiz();\n\n$(\"#join\").on(\"click\", function () {\n  const student = $('#list [aria-pressed=\"true\"]')[0];\n  const team = $('input[name=\"team\"]:checked').val();\n  register(student, team);\n});\n\n// Shared quiz controls. Change the example above to explore the lesson.\nfunction setupQuiz() {\n  const panel = document.getElementById(\"quiz\");\n  const roster = document.getElementById(\"list\");\n  const msg = document.getElementById(\"msg\");\n  if (!panel || !roster || !msg) return;\n\n  const team = () => panel.querySelector('input[name=\"team\"]:checked')?.value;\n  const chosen = () => roster.querySelector('[aria-pressed=\"true\"]');\n  const motion = !matchMedia(\"(prefers-reduced-motion: reduce)\").matches;\n  const rows = () => Array.from(roster.children);\n\n  function show(text, state) {\n    msg.textContent = text;\n    msg.dataset.state = state;\n    if (motion) msg.animate(\n      [{ transform: \"translateY(4px)\", opacity: .42 }, { transform: \"none\", opacity: 1 }],\n      { duration: 190 }\n    );\n  }\n\n  function select(row) {\n    for (const el of rows()) el.setAttribute(\"aria-pressed\", String(el === row));\n    const n = rows().indexOf(row);\n    show(row.textContent + \" · \" + (team() || \"Choose a team\") + \"   —   Press Join\", \"pick\");\n    console.log(\"list.children[\" + n + \"] → \" + row.textContent);\n  }\n\n  function buttonRow(el) {\n    el.tabIndex = 0;\n    el.setAttribute(\"role\", \"button\");\n    if (!el.hasAttribute(\"aria-pressed\")) el.setAttribute(\"aria-pressed\", \"false\");\n    el.setAttribute(\"aria-label\", el.textContent.trim());\n    if (!el.matches(\".player,.guest\")) el.dataset.kind = \"other\";\n  }\n  rows().forEach(buttonRow);\n  new MutationObserver(() => rows().forEach(buttonRow))\n    .observe(roster, { childList: true, subtree: true });\n  roster.addEventListener(\"click\", e => {\n    const row = e.target.closest(\"li\");\n    if (row) select(row);\n  });\n  roster.addEventListener(\"keydown\", e => {\n    if (e.key === \"Enter\" || e.key === \" \") {\n      e.preventDefault();\n      e.target.click();\n    }\n  });\n  panel.addEventListener(\"change\", e => {\n    if (e.target.name !== \"team\") return;\n    if (panel.querySelector(\"label.hit\") && panel.querySelectorAll(\"label.hit\").length === 1) {\n      panel.querySelectorAll(\"label\").forEach(l => l.classList.toggle(\"hit\", l.contains(e.target)));\n    }\n    const row = chosen();\n    show((row ? row.textContent : \"Pick a student\") + \" · \" + team() + (row ? \"   —   Press Join\" : \"\"), \"pick\");\n    console.log(\"Team → \" + team());\n  });\n\n  function finish(row, colour) {\n    if (!row || !colour) {\n      const tip = !row ? \"Choose a student first. Try Kabir.\" : \"Choose Blue or Red first.\";\n      show(tip, \"warn\");\n      console.warn(tip);\n      return;\n    }\n    const text = row.textContent + \" joined \" + colour;\n    show(text, \"joined\");\n    console.log(text);\n    const play = document.createElement(\"button\");\n    play.textContent = \"Play quiz\";\n    play.type = \"button\";\n    play.onclick = () => round(row.textContent, colour, play);\n    msg.append(play);\n    celebrate();\n  }\n\n  // A short practice round for the selected student.\n  function round(name, colour, play) {\n    const [question, options, solution, reason] = [\"Which selector highlights both players but skips the guest?\", [\"$(\\\"li\\\")\", \"$(\\\".player\\\")\"], 1, \"All three are list items, but only two share the player class.\"];\n    const card = document.createElement(\"section\");\n    card.id = \"round\";\n    const add = (tag, value) => {\n      const el = document.createElement(tag);\n      el.textContent = value;\n      card.append(el);\n      return el;\n    };\n    add(\"strong\", name + \"  /  Team \" + colour + \"  ·  One question\");\n    const title = add(\"h2\", question);\n    title.tabIndex = -1;\n    const choices = options.map(text => add(\"button\", text));\n    const reply = add(\"p\", \"Choose an answer to score a point.\");\n    reply.setAttribute(\"aria-live\", \"polite\");\n    choices.forEach((button, i) => {\n      button.onclick = () => {\n        const correct = i === solution;\n        button.className = correct ? \"correct\" : \"wrong\";\n        reply.textContent = correct ? \"Correct! \" + name + \" scored 1 point. \" + reason : \"Try again. \" + reason;\n        console.log(reply.textContent);\n        if (correct) {\n          choices.forEach(b => b.disabled = true);\n          celebrate();\n        }\n      };\n    });\n    add(\"button\", \"Back to registration\").onclick = () => {\n      card.remove();\n      panel.hidden = false;\n      play.focus();\n    };\n    panel.hidden = true;\n    document.body.append(card);\n    title.focus({ preventScroll: true });\n  }\n\n  function celebrate() {\n    if (!motion) return;\n    for (let i = 0; i < 22; i++) {\n      const flake = document.createElement(\"i\");\n      flake.style.cssText = \"position:fixed;left:74%;top:76%;width:6px;height:9px;pointer-events:none;border-radius:2px;z-index:4\";\n      flake.style.background = [\"#ffc51e\", \"#533be5\", \"#0dc79e\", \"#fb6883\"][i % 4];\n      document.body.append(flake);\n      const x = Math.random() * 310 - 210;\n      const y = Math.random() * 140 + 50;\n      flake.animate([\n        { transform: \"scale(.2)\" },\n        { transform: \"translate(\" + x + \"px,-\" + y + \"px) rotate(220deg)\", offset: .5 },\n        { transform: \"translate(\" + x * 1.3 + \"px,40px) rotate(540deg)\", opacity: 0 }\n      ], { duration: 690 + Math.random() * 310, easing: \"ease-out\" }).onfinish = () => flake.remove();\n    }\n  }\n  return finish;\n}\n",
  "out": "Counts in order are 3, 1, 2, 11, 4, 2, 3 and 1. Asha is highlighted.",
  "trial": "Change li:first-child to li:last-child. Edit the last line to use .last() too.",
  "why": "Both the CSS rule and the jQuery method find Asha here. With two lists, :first-child can match twice while .first() still picks a single item.",
  "url": "https://api.jquery.com/category/selectors/",
  "quiz": true,
  "snippet": "const rules = [\"li\", \"#title\", \".player\", \"main *\",\n  \"h1, li\", \"input[name=team]\", \"ul > li\", \"li:first-child\"];\nfor (const rule of rules) {\n  console.log(rule, $(rule).length);\n}\n$(\"li\").first().addClass(\"hit\");"
 },
 {
  "track": "jq",
  "slide": 18,
  "id": "challenge",
  "title": "Class challenge",
  "group": "Practice & recap",
  "desc": "Build a player list that responds even when someone joins later. Click Add, then click the new name.",
  "parts": [
   [
    "on",
    "Attach a handler to the list."
   ],
   [
    "li",
    "Listen for events bubbling from a matching item."
   ],
   [
    "this",
    "The matching list item for this click."
   ],
   [
    "toggleClass",
    "Switch its highlight on or off."
   ]
  ],
  "html": "<h2>College Quiz</h2>\n<ul id=\"list\"><li>Asha</li><li>Kabir</li></ul>\n<button id=\"add\">Add</button>",
  "css": "* { box-sizing: border-box }\nbody {\n  margin: 0; padding: 20px;\n  font: 16px/1.45 system-ui, sans-serif;\n  color: #15243d; background: #fff;\n}\nh1,h2,h3 { font-size: 22px; margin: 0 0 12px }\np { margin: 8px 0; padding: 4px 0 }\nul { padding-left: 24px }\nli { margin: 4px 0 }\nbutton {\n  font: inherit; font-weight: 600;\n  background: #2356df; color: white;\n  border: 0; border-radius: 8px;\n  padding: 7px 16px; cursor: pointer;\n}\nbutton:hover { background: #103bab }\ninput,select { accent-color: #2356df; font: inherit }\ninput[type=text],select {\n  max-width: 100%; padding: 6px;\n  border: 1px solid #9eabc4; border-radius: 6px;\n}\nlabel { margin-right: 10px }\n.hit, .ready { background: #ffea88; color: #162042 }\nli { cursor: pointer; padding: 5px }",
  "js": "$(\"#add\").on(\"click\", function () {\n  $(\"<li>\").text(\"Mira\").appendTo(\"#list\");\n});\n$(\"#list\").on(\"click\", \"li\", function () {\n  $(this).toggleClass(\"hit\");\n  console.log($(this).text());\n});",
  "out": "Click Add. Click Mira to highlight the new name and log Mira.",
  "trial": "Change Mira to your name. Can the same handler still highlight it?",
  "why": "Delegation lets the stable parent handle clicks from future children. Direct handlers attached only to the old items would miss Mira.",
  "url": "https://api.jquery.com/on/"
 }
].map(l => l.quiz ? {...l,css:QUIZ_STYLE} : l);
