const $=s=>document.querySelector(s),app=$('#app'),KEY='patri1',SUB=['History','Geography','Polity'];
let S={days:{},tries:[],exam:''},run=null,tick;
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const day=(d=new Date)=>d.toLocaleDateString('en-CA');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const qs=ti=>TOPICS[ti].q.map(l=>{const [q,c,...w]=l.split('|');return{q,c,o:mix([c,...w]),ti}});
const pool=subs=>TOPICS.flatMap((t,i)=>subs.includes(t.s)?qs(i):[]);
const TESTS=[['h','History mock',['History']],['g','Geography mock',['Geography']],['p','Polity mock',['Polity']],['hp','History + Polity mock',['History','Polity']],['all','Full GK mock',SUB]];
const last=id=>S.tries.filter(a=>a.id===id).pop();
function streak(){let n=0,d=new Date;if(!S.days[day(d)])d.setDate(d.getDate()-1);while(S.days[day(d)]){n++;d.setDate(d.getDate()-1)}return n}
function graph(){const a=S.tries.slice(-12);return a.length?`<div class="bars">${a.map(x=>`<i style="height:${x.acc}%" title="${x.name}: ${x.acc}% accuracy"></i>`).join('')}</div><p class="mut">Accuracy in your last ${a.length} tests</p>`:'<p>Take a quiz or mock to start your graph.</p>'}
function home(){const n=new Date,y=n.getFullYear(),m=n.getMonth(),left=S.exam?Math.ceil((new Date(S.exam+'T00:00')-new Date(day()+'T00:00'))/864e5):null;
let c='SMTWTFS'.split('').map(x=>`<b>${x}</b>`).join('')+'<i></i>'.repeat(new Date(y,m,1).getDay());
for(let i=1;i<=new Date(y,m+1,0).getDate();i++){const k=day(new Date(y,m,i));c+=`<span class="${S.days[k]?'on':''} ${k===day()?'today':''}">${i}</span>`}
app.innerHTML=`<h1>Your RRB NTPC preparation</h1><div class="grid"><div class="box"><div class="big">${streak()} day streak</div><p>Finish one quiz or mock a day to keep it going.</p><a class="btn" href="#learn">Study a topic</a><a class="btn alt" href="#tests">Take a mock</a></div>
<div class="box"><h3>Exam countdown</h3><div class="big">${left===null?'Set date':left<0?'Date passed':left+' days'}</div><label>Your exam date <input type="date" id="ex" value="${S.exam}"></label></div>
<div class="box"><h3>${n.toLocaleString('en',{month:'long'})} study calendar</h3><div class="cal">${c}</div></div><div class="box"><h3>Learning graph</h3>${graph()}</div></div>`;
$('#ex').onchange=e=>{S.exam=e.target.value;save();home()}}
function learn(){app.innerHTML='<h1>Learn</h1>'+SUB.map(s=>`<h2>${s}</h2><div class="grid">${TOPICS.map((t,i)=>t.s!==s?'':`<div class="box"><h3>${t.t}</h3><a class="btn" href="#topic-${i}">Open notes</a>${last('t'+i)?`<span class="ok">Completed, ${last('t'+i).acc}%</span>`:''}</div>`).join('')}</div>`).join('')}
function topic(i){const t=TOPICS[i];if(!t)return learn();const br=t.n.map(l=>l.split(': ')),v=VIDEOS[t.t];
app.innerHTML=`<h1>${t.t}</h1><div class="box"><h2>Short notes</h2>${br.map(([k,x])=>`<p><b>${k}:</b> ${x}.</p>`).join('')}</div>
<div class="box"><h2>Mind map</h2><div class="map"><div class="root">${t.t}</div><ul>${br.map(([k,x])=>`<li><b>${k}</b><span>${x.split('; ').map(p=>`<small>${p}</small>`).join('')}</span></li>`).join('')}</ul></div></div>
<div class="box"><h2>Video</h2>${v?`<iframe src="https://www.youtube.com/embed/${v}" allowfullscreen></iframe>`:`<a class="btn alt" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(t.t+' RRB NTPC class')}">Find classes on YouTube</a>`}</div>
<button onclick="start('t${i}')">${last('t'+i)?'Reattempt quiz':'Start quiz'} (30 sec per question)</button>`}
function tests(){app.innerHTML='<h1>Mock tests</h1><p>54 seconds per question. 1 mark for a correct answer, one third deducted for a wrong one.</p><div class="grid">'+TESTS.map(([id,n,s])=>{const l=last(id),c=pool(s).length;return `<div class="box"><h3>${n}</h3><p>${c} questions, ${Math.ceil(c*.9)} minutes</p>${l?`<p class="ok">Completed: ${l.score}/${l.max}</p><a class="btn alt" href="#result-${l.at}">View analysis</a>`:''}<button onclick="start('${id}')">${l?'Reattempt':'Start mock'}</button></div>`}).join('')+'</div>'}
function start(id){const quiz=id[0]==='t',t=TESTS.find(x=>x[0]===id),Q=quiz?mix(qs(+id.slice(1))):mix(pool(t[2])).sort((a,b)=>SUB.indexOf(TOPICS[a.ti].s)-SUB.indexOf(TOPICS[b.ti].s));
Q.forEach(q=>Object.assign(q,{a:null,r:false,seen:false,sec:0}));
run={id,quiz,name:quiz?TOPICS[id.slice(1)].t+' quiz':t[1],Q,i:0,left:quiz?30:Math.ceil(Q.length*.9)*60,stamp:Date.now()};
clearInterval(tick);tick=setInterval(clock,500);draw()}
function spend(){const s=Math.floor((Date.now()-run.stamp)/1000);if(s){run.stamp+=s*1000;run.Q[run.i].sec+=s;run.left-=s}}
const fmt=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
function clock(){spend();if(run.left<=0){if(run.quiz&&run.i<run.Q.length-1)return go(run.i+1);return finish()}$('#clock').textContent=fmt(run.left)}
function go(i){spend();if(i<0||i>=run.Q.length)return;run.i=i;if(run.quiz){run.left=30;run.stamp=Date.now()}draw()}
function draw(){const {Q,i,quiz}=run,q=Q[i];q.seen=true;
app.innerHTML=`<h2>${run.name}</h2><div class="cbt"><div class="box"><b>Question ${i+1} of ${Q.length}</b> <span class="mut">${TOPICS[q.ti].s}</span><p>${q.q}</p>
${q.o.map((o,k)=>`<label class="opt"><input type="radio" name="o" ${q.a===o?'checked':''} onchange="pick(${k})"> ${o}</label>`).join('')}
${quiz?`<button onclick="${i<Q.length-1?`go(${i+1})`:'finish()'}">${i<Q.length-1?'Next question':'Submit quiz'}</button>`:`<button class="alt" onclick="go(${i-1})">Previous</button><button class="alt" onclick="pick(-1)">Clear response</button><button class="alt" onclick="mark()">${q.r?'Unmark review':'Mark for review'}</button><button onclick="go(${(i+1)%Q.length})">Save and next</button>`}</div>
<aside class="box"><div>Time left</div><div class="big" id="clock">${fmt(run.left)}</div>${quiz?'':`<div class="pal">${Q.map((x,k)=>`<button class="${x.r?'rev':x.a?'ans':x.seen?'seen':''} ${k===i?'cur':''}" onclick="go(${k})">${k+1}</button>`).join('')}</div><p class="mut">Green: answered. Red: not answered. Violet: marked. Grey: not visited. Marked answers are still scored.</p><button onclick="ask(this)">Submit test</button>`}</aside></div>`}
function pick(k){const q=run.Q[run.i];q.a=k<0?null:q.o[k];draw()}
function mark(){run.Q[run.i].r^=1;draw()}
function ask(b){if(b.dataset.ok)return finish();b.dataset.ok=1;b.textContent=`${run.Q.filter(q=>!q.a).length} unanswered. Tap again to submit`}
function finish(){spend();clearInterval(tick);const Q=run.Q,c=Q.filter(q=>q.a===q.c).length,w=Q.filter(q=>q.a&&q.a!==q.c).length,at=Date.now();
S.tries.push({at,id:run.id,name:run.name,c,w,max:Q.length,score:+(run.quiz?c:c-w/3).toFixed(2),acc:c+w?Math.round(c*100/(c+w)):0,Q:Q.map(({q,a,c,ti,sec})=>({q,a,c,ti,sec}))});
S.tries=S.tries.slice(-60);S.days[day()]=1;save();run=null;location.hash='result-'+at}
function result(at){const r=S.tries.find(x=>x.at==at);if(!r)return progress();const by={};r.Q.forEach(q=>{const t=by[q.ti]||(by[q.ti]=[0,0]);t[0]+=q.a===q.c;t[1]++});const secs=r.Q.reduce((n,q)=>n+q.sec,0);
app.innerHTML=`<h1>${r.name}: analysis</h1><div class="box"><div class="big">${r.score} / ${r.max}</div><p>${r.c} correct, ${r.w} wrong, ${r.max-r.c-r.w} skipped. Accuracy ${r.acc}%. Time ${fmt(secs)}, average ${Math.round(secs/r.max)} sec per question.</p><button onclick="start('${r.id}')">Reattempt</button></div>
<div class="box"><h2>Topic-wise</h2>${Object.entries(by).map(([i,[c,n]])=>`<p><a href="#topic-${i}">${TOPICS[i].t}</a>: ${c}/${n}<br><progress value="${c}" max="${n}"></progress></p>`).join('')}</div>
<h2>Question review</h2>${r.Q.map((q,k)=>`<div class="box"><b>${k+1}. ${q.q}</b><p class="${q.a===q.c?'ok':'no'}">Your answer: ${q.a||'Skipped'} (${q.sec} sec)</p><p>Correct answer: ${q.c}</p></div>`).join('')}`}
function progress(){app.innerHTML=`<h1>My progress</h1><div class="box">${graph()}</div>${[...S.tries].reverse().map(a=>`<div class="box"><a href="#result-${a.at}">${a.name}</a>: ${a.score}/${a.max}, ${new Date(a.at).toLocaleDateString()}</div>`).join('')}`}
function route(){if(run){clearInterval(tick);run=null}const [p,x]=location.hash.slice(1).split('-');({learn,tests,progress,topic,result}[p]||home)(x);scrollTo(0,0)}
addEventListener('hashchange',route);addEventListener('beforeunload',e=>{if(run)e.preventDefault()});route();
