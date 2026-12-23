const Q_=s=>document.querySelector(s),esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
// tests: at least 30 questions, six full and mega mocks
K.q=['Quiz',30,30,1];K.t=['Topic test',45,45,1];K.f=['Full mock',17,54,6];K.m=['Mega test',34,54,6];
const rnd=(a,seed)=>{a=[...a];for(let i=a.length-1;i>0;i--){seed=(seed*9301+49297)%233280;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
groups=function(k,ti){if(k==='q'||k==='t'){const t=+ti,own=qs(t),rest=pool(TOPICS[t].s).filter(q=>q.ti!==t);return[own.concat(k==='q'?rest:rest.reverse()).slice(0,K[k][1])]}
return SUB.map((s,x)=>k==='x'?pool(s):Array.from({length:6},(_,n)=>rnd(pool(s),n*97+x*13+k.charCodeAt(0)).slice(0,K[k][1])).flat())};
sets=function(k,ti=0){return k==='x'?Math.min(30,Math.ceil(Math.max(...SUB.map(s=>pool(s).length))/5)):K[k][3]};
// theme, header, search
const theme=t=>{document.documentElement.dataset.theme=t;store('pwr_theme',t)};theme(store('pwr_theme')||'light');
function find(){const q=Q_('#sq').value.trim();if(!q)return;const e=encodeURIComponent(q),hit=TOPICS.map((t,i)=>[t,i]).filter(([t])=>(t.t+t.n.join()).toLowerCase().includes(q.toLowerCase())).slice(0,8);
const L=(u,n)=>`<a class="btn" target="_blank" rel="noopener" href="${u}">${n}</a>`;
pop(`<h2>Search: ${esc(q)}</h2>${L('https://en.wikipedia.org/wiki/Special:Search?search='+e,'Wikipedia')}${L('https://chatgpt.com/?q='+e,'ChatGPT')}${L('https://claude.ai/new?q='+e,'Claude')}<a class="btn" target="_blank" rel="noopener" href="https://gemini.google.com/app" onclick="navigator.clipboard?.writeText(Q_('#sq').value)">Gemini (copies your question, then paste)</a><h3>In this site</h3>${hit.map(([t,i])=>`<p><a href="#topic-${i}" onclick="shut()">${t.t}</a></p>`).join('')||'<p>No matching topic.</p>'}`)}
function pop(h){shut();const d=document.createElement('div');d.className='modal';d.id='pop';d.innerHTML=`<div class="box">${h}<p><button class="alt" onclick="shut()">Close</button></p></div>`;document.body.append(d)}
function shut(){Q_('#pop')?.remove()}
// accounts (stored on this device)
const users=()=>store('pwr_users')||{},me=()=>users()[localStorage.getItem('pwr_user')];
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function gate(signup=!Object.keys(users()).length){Q_('#gate')?.remove();const d=document.createElement('div');d.id='gate';d.className='modal';
d.innerHTML=`<div class="box">${logo}<h2>${signup?'Create your profile':'Welcome back'}</h2><input id="un" placeholder="User name" autocomplete="username"><input id="pw" type="password" placeholder="Password">${signup?'<input id="nm" placeholder="Your name"><input id="ag" type="number" min="10" max="70" placeholder="Age"><select id="gd"><option value="">Gender</option><option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option></select>':''}<p class="no" id="er"></p><button onclick="enter(${signup})">${signup?'Sign up':'Log in'}</button><button class="alt" onclick="gate(${!signup})">${signup?'I have a profile':'New here? Sign up'}</button><p class="mut">Your profile and progress are saved in this browser only.</p></div>`;document.body.append(d)}
async function enter(signup){const v=i=>Q_('#'+i).value.trim(),u=v('un').toLowerCase(),all=users(),fail=m=>Q_('#er').textContent=m;if(!u||v('pw').length<4)return fail('Enter a user name and a password of 4 or more characters.');const h=await hash(u+v('pw'));
if(signup){if(all[u])return fail('That user name is taken on this device.');if(!v('nm')||!v('ag')||!v('gd'))return fail('Fill in your name, age and gender.');const first=!Object.keys(all).length;all[u]={h,nm:v('nm'),ag:v('ag'),gd:v('gd')};store('pwr_users',all);
if(first)for(const k of['patri1','patri_pyq'])if(localStorage.getItem(k))localStorage.setItem(k+'_'+u,localStorage.getItem(k))}else if(!all[u]||all[u].h!==h)return fail('User name or password is wrong.');
localStorage.setItem('pwr_user',u);location.hash='home';location.reload()}
function logout(){localStorage.removeItem('pwr_user');location.reload()}
function profile(){const u=me();pop(`<h2>${esc(u.nm)}</h2><p>User name: ${esc(localStorage.getItem('pwr_user'))}<br>Age: ${esc(u.ag)}<br>Gender: ${esc(u.gd)}</p><button onclick="logout()">Log out</button>`)}
const logo='<span class="logo"><svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="9" fill="#c8102e"/><path d="M8 26L18 8l10 18h-6l-4-8-4 8z" fill="#fff"/></svg> Prep with <b>Rahul</b></span>';
document.body.querySelector('header').outerHTML=`<header><a href="#home">${logo}</a><nav>${[['home','Home'],['learn','Learn'],['tests','Mock tests'],['battle','Quiz battle'],['notes','Handwritten notes'],['pyq','RRB JE PYQ'],['progress','My progress']].map(([h,n])=>`<a href="#${h}">${n}</a>`).join('')}</nav><form onsubmit="event.preventDefault();find()"><input id="sq" placeholder="Search a topic" aria-label="Search"><button aria-label="Search">🔍</button></form><span>🔥 ${streak()}</span><button onclick="theme(document.documentElement.dataset.theme==='dark'?'light':'dark')" aria-label="Dark or light mode">🌓</button><button onclick="profile()" aria-label="Profile">👤</button></header><div class="tick"><b>Sarkari Result</b><div id="tk"></div></div>`;
document.body.insertAdjacentHTML('beforeend',`<footer>${logo}<p>Practice for railway exams: notes, mind maps, tests and previous year papers.</p><p><a href="#learn">Learn</a> · <a href="#tests">Tests</a> · <a href="#notes">Notes</a> · <a target="_blank" rel="noopener" href="https://www.sarkariresult.com/">Sarkari Result</a></p></footer>`);
const ticker=a=>Q_('#tk').innerHTML=`<p>${a.map(x=>`<a target="_blank" rel="noopener" href="${esc(x.u)}">${esc(x.t)}</a>`).join('')}</p>`;
ticker([{t:'Open Sarkari Result for the latest jobs, admit cards and results',u:'https://www.sarkariresult.com/'}]);fetch('/api/updates').then(r=>r.json()).then(a=>a.length&&ticker(a)).catch(()=>{});
// home: greeting and calendar
const oldHome=home;let cm=new Date();
home=function(){oldHome();const u=me(),h=new Date().getHours();Q_('.hero').insertAdjacentHTML('afterbegin',u?`<p class="hi">Good ${h<12?'morning':h<17?'afternoon':'evening'}, ${esc(u.nm)}. Welcome to Prep with Rahul.</p>`:'');cal()};
function cal(){const box=Q_('.cal')?.parentElement;if(!box)return;const y=cm.getFullYear(),m=cm.getMonth(),notes=S.notes||{};let c='SMTWTFS'.split('').map(x=>`<b>${x}</b>`).join('')+'<i></i>'.repeat(new Date(y,m,1).getDay());
for(let i=1;i<=new Date(y,m+1,0).getDate();i++){const k=day(new Date(y,m,i));c+=`<button class="${S.days[k]?'on':''} ${k===day()?'today':''}" onclick="pick_('${k}')">${i}${notes[k]?'•':''}</button>`}
box.innerHTML=`<button onclick="move(-1)" aria-label="Previous month">‹</button> <b>${cm.toLocaleString('en',{month:'long',year:'numeric'})}</b> <button onclick="move(1)" aria-label="Next month">›</button><div class="cal">${c}</div>`}
function move(n){cm=new Date(cm.getFullYear(),cm.getMonth()+n,1);cal()}
function pick_(k){const done=S.tries.filter(t=>day(new Date(t.at))===k);pop(`<h2>${new Date(k+'T00:00').toDateString()}</h2>${done.map(t=>`<p><a href="#result-${t.at}" onclick="shut()">${t.name}: ${t.score}/${t.max}</a></p>`).join('')||'<p>No tests on this day.</p>'}<textarea id="nt" placeholder="Study plan or reminder">${esc((S.notes||{})[k]||'')}</textarea><button onclick="S.notes=S.notes||{};S.notes['${k}']=Q_('#nt').value;save();shut();cal()">Save note</button>`)}
// topic tabs and clickable mind map
function topic(i){const t=TOPICS[i];if(!t)return learn();const br=t.n.map(l=>[l.slice(0,l.indexOf(': ')),l.slice(l.indexOf(': ')+2)]),all=qs(+i);
app.innerHTML=`<h1>${t.t}</h1><div>${['Short notes','Mind map','Revision Q&A','Video','Practice'].map((n,k)=>`<button class="tab ${k?'alt':''}" onclick="tab(${k})">${n}</button>`).join('')}</div>
<div class="pane box"><table>${br.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table></div>
<div class="pane box" hidden><p>Tap a branch for details.</p><h3 class="root">${t.t}</h3><div class="grid">${br.map(([k],j)=>`<button class="alt" onclick="node(${i},${j})">${k}</button>`).join('')}</div><div id="nd"></div></div>
<div class="pane box" hidden>${all.map(q=>`<details><summary>${q.q}</summary><p class="ok">${q.c}</p><p>${q.e||''}</p></details>`).join('')}</div>
<div class="pane box" hidden>${br.slice(0,12).map(([k])=>`<a class="btn alt" target="_blank" rel="noopener" href="${yt(t.t+' '+k)}">Watch: ${k}</a>`).join('')}</div>
<div class="pane" hidden><div class="grid">${card('q',i,0)}${card('t',i,0)}</div></div>`}
function tab(n){document.querySelectorAll('.pane').forEach((p,i)=>p.hidden=i!==n);document.querySelectorAll('.tab').forEach((b,i)=>b.classList.toggle('alt',i!==n))}
function node(i,j){const l=TOPICS[i].n[j],k=l.slice(0,l.indexOf(': ')),v=l.slice(l.indexOf(': ')+2),rel=qs(i).filter(q=>v.split('; ').some(p=>p.includes(q.c))||q.q.includes(k));
Q_('#nd').innerHTML=`<div class="box"><h3>${k}</h3><ul>${v.split('; ').map(p=>`<li>${p}</li>`).join('')}</ul>${rel.map(q=>`<p><b>${q.q}</b> ${q.c}. ${q.e||''}</p>`).join('')}<a class="btn alt" target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(k+' '+v.split(';')[0])}">Read more on Wikipedia</a></div>`}
// progress charts
const oldProgress=progress;
progress=function(){oldProgress();const T_=S.tries,c=T_.reduce((a,t)=>a+t.c,0),w=T_.reduce((a,t)=>a+t.w,0),n=T_.reduce((a,t)=>a+t.max,0),a=n?c*360/n:0,b=n?a+w*360/n:0,last=T_.slice(-12),X=i=>10+i*280/Math.max(1,last.length-1);
let heat='';for(let i=83;i>=0;i--){const d=new Date;d.setDate(d.getDate()-i);const k=day(d);heat+=`<button class="${S.days[k]?'on':''}" onclick="pick_('${k}')" title="${k}" aria-label="${k}"></button>`}
app.querySelector('h1').insertAdjacentHTML('afterend',`<div class="grid"><div class="box"><h3>Answers so far (tap)</h3><div class="pie donut" onclick="pop('<h2>Totals</h2><p>Correct ${c}<br>Wrong ${w}<br>Skipped ${n-c-w}</p>')" style="background:conic-gradient(var(--go) ${a}deg,var(--stop) 0 ${b}deg,var(--line) 0)"></div></div>
<div class="box"><h3>Score trend (tap a point)</h3><svg viewBox="0 0 300 120"><polyline fill="none" stroke="#c8102e" stroke-width="3" points="${last.map((t,i)=>X(i)+','+(110-t.acc)).join(' ')}"/>${last.map((t,i)=>`<a href="#result-${t.at}"><circle cx="${X(i)}" cy="${110-t.acc}" r="6" fill="#c8102e"><title>${t.name} ${t.acc}%</title></circle></a>`).join('')}</svg></div>
<div class="box"><h3>Consistency: ${streak()} day streak</h3><div class="heat">${heat}</div></div></div>`)}
// quiz battle
let B;
function battle(){app.innerHTML=`<h1>Quiz battle</h1><div class="box"><p>30 questions against the computer. Pick how sharp it is.</p>${[['Easy',.5],['Medium',.7],['Hard',.9]].map(([n,p])=>`<button onclick="fight(${p})">${n}</button>`).join('')}</div>`}
function fight(p){B={p,i:0,you:0,cpu:0,Q:mix(SUB.flatMap(pool)).slice(0,30)};round()}
function round(){const q=B.Q[B.i];if(!q){S.days[day()]=1;save();return app.innerHTML=`<div class="box"><h1>${B.you>B.cpu?'You win':B.you<B.cpu?'Computer wins':'Draw'}</h1><div class="big">${B.you} : ${B.cpu}</div><button onclick="battle()">Play again</button></div>`}B.o=mix([q.c,...q.w]);B.done=false;
app.innerHTML=`<div class="box"><h2>You ${B.you} : ${B.cpu} Computer</h2><p>Question ${B.i+1} of 30</p><h3>${q.q}</h3>${B.o.map((o,k)=>`<button class="opt" onclick="hit(${k})">${o}</button>`).join('')}<div id="fb"></div></div>`}
function hit(k){if(B.done)return;B.done=true;const q=B.Q[B.i],ok=B.o[k]===q.c,cp=Math.random()<B.p;B.you+=ok;B.cpu+=cp;Q_('#fb').innerHTML=`<p class="${ok?'ok':'no'}">${ok?'Correct':'Wrong. Answer: '+q.c}. Computer was ${cp?'right':'wrong'}.</p><button onclick="B.i++;round()">Next</button>`}
function notes(){app.innerHTML=`<h1>Handwritten notes</h1><div class="grid">${['History','Geography','Polity'].map(s=>{const f='notes-'+s.toLowerCase()+'.pdf';return `<div class="box"><h3>${s}</h3><button onclick="Q_('#pv').innerHTML='<iframe class=&quot;pdf&quot; src=&quot;${f}&quot; title=&quot;${s} notes&quot;></iframe>'">Preview</button><a class="btn alt" href="${f}" download>Download PDF</a><a class="btn alt" href="${f}" target="_blank">Open</a></div>`}).join('')}</div><div id="pv"></div>`}
function route(){clearInterval(tick);run=null;shut();const [p,x]=location.hash.slice(1).split('-');({learn,tests,progress,topic,result,pyq,battle,notes}[p]||home)(x);scrollTo(0,0)}
addEventListener('hashchange',()=>route());route();if(!me())gate();
