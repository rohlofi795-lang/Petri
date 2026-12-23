const $=s=>document.querySelector(s),app=$('#app'),KEY='patri1'+(localStorage.getItem('pwr_user')?'_'+localStorage.getItem('pwr_user'):''),SUB=['History','Geography','Polity','Economy','Biology','Static GK'];
let S={days:{},tries:[],exam:'',paused:{},count:{}},run=null,tick,asked=false;
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const day=(d=new Date)=>d.toLocaleDateString('en-CA'),fmt=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const yt=x=>'https://www.youtube.com/results?search_query='+encodeURIComponent(x);
const qs=ti=>TOPICS[ti].q.map(l=>{const [m,e]=l.split('~'),[q,c,...w]=m.split('|');return{q,c,e,w,ti}});
const pool=s=>TOPICS.flatMap((t,i)=>t.s===s?qs(i):[]);
// kind: [name, questions per topic or subject, seconds per question, maximum sets]
const K={q:['Quiz',15,30,20],t:['Topic test',30,45,20],x:['Mixed test',5,54,30],f:['Full mock',50,54,30],m:['Mega test',200,54,30]};
let groups=(k,ti)=>k==='q'||k==='t'?[qs(ti)]:SUB.map(pool);
let sets=(k,ti=0)=>Math.min(K[k][3],Math.max(...groups(k,ti).map(g=>Math.ceil(g.length/K[k][1]))));
const title=(k,ti,n)=>`${k==='q'||k==='t'?TOPICS[ti].t+': ':''}${K[k][0]} ${+n+1}`;
const status=id=>S.paused[id]?'Paused':S.count[id]?`Completed, ${S.count[id]} attempt${S.count[id]>1?'s':''}`:'Not started';
const last=id=>S.tries.filter(a=>a.id===id).pop();
function card(k,ti,n){const id=`${k}.${ti}.${n}`,c=groups(k,ti).reduce((a,g)=>a+g.slice(n*K[k][1],(+n+1)*K[k][1]).length,0),l=last(id);
return `<div class="box"><h3>${title(k,ti,n)}</h3><p>${c} questions, ${fmt(c*K[k][2])} min</p><p class="${S.paused[id]?'no':S.count[id]?'ok':'mut'}">${status(id)}</p><button onclick="start('${id}')">${S.paused[id]?'Resume':S.count[id]?'Reattempt':'Start'}</button>${l?`<a class="btn alt" href="#result-${l.at}">Analysis</a>`:''}</div>`}
const series=(k,ti=0)=>Array.from({length:sets(k,ti)},(_,n)=>card(k,ti,n)).join('');
const bars=rows=>rows.map(([n,v])=>`<div class="row"><span>${n}</span><i><b style="width:${v}%"></b></i><em>${v}%</em></div>`).join('')||'<p>No data yet. Take a test to see it here.</p>';
function bySubject(Q){const m={};Q.forEach(q=>{const s=TOPICS[q.ti].s,x=m[s]||(m[s]=[0,0]);x[0]+=q.a===q.c;x[1]++});return Object.entries(m).map(([s,[c,n]])=>[s,Math.round(c*100/n)])}
function streak(){let n=0,d=new Date;if(!S.days[day(d)])d.setDate(d.getDate()-1);while(S.days[day(d)]){n++;d.setDate(d.getDate()-1)}return n}
const graph=()=>`<div class="bars">${S.tries.slice(-12).map(x=>`<i style="height:${x.acc}%" title="${x.name}: ${x.acc}%"></i>`).join('')}</div><p class="mut">Accuracy in your recent tests</p>`;
function home(){const n=new Date,y=n.getFullYear(),m=n.getMonth(),left=S.exam?Math.ceil((new Date(S.exam+'T00:00')-new Date(day()+'T00:00'))/864e5):null;
let c='SMTWTFS'.split('').map(x=>`<b>${x}</b>`).join('')+'<i></i>'.repeat(new Date(y,m,1).getDay());
for(let i=1;i<=new Date(y,m+1,0).getDate();i++){const k=day(new Date(y,m,i));c+=`<span class="${S.days[k]?'on':''} ${k===day()?'today':''}">${i}</span>`}
app.innerHTML=`<section class="hero"><h1>Next stop: your railway job</h1><p>Learn six subjects, practise on a real exam screen and see what to fix.</p><a class="btn gold" href="#learn">Start learning</a><a class="btn gold" href="#tests-f">Take a full mock</a><div class="big">${streak()} day streak</div></section>
<div class="grid">${SUB.map((s,i)=>`<a class="tile c${i}" href="#learn-${i}"><h2>${s}</h2>${TOPICS.filter(t=>t.s===s).length} topics, ${pool(s).length} questions</a>`).join('')}</div><h2>Practise</h2>
<div class="grid">${[['q','Short quizzes by topic'],['t','Longer tests by topic'],['x','A little of every subject'],['f','All subjects, in sections'],['m','The longest challenge']].map(([k,d])=>`<a class="tile" href="#tests-${k}"><h3>${K[k][0]}</h3>${d}</a>`).join('')}</div>
<div class="grid"><div class="box"><h3>Exam countdown</h3><div class="big">${left===null?'Set date':left<0?'Date passed':left+' days'}</div><input type="date" id="ex" value="${S.exam}" aria-label="Exam date"></div><div class="box"><h3>${n.toLocaleString('en',{month:'long'})} study calendar</h3><div class="cal">${c}</div></div><div class="box"><h3>Learning graph</h3>${graph()}</div></div>`;
$('#ex').onchange=e=>{S.exam=e.target.value;save();home()};pyqHome();popup()}
function popup(){const p=Object.values(S.paused);if(asked||!p.length)return;asked=true;const d=document.createElement('div');d.className='modal';
d.innerHTML=`<div class="box"><h2>You have paused tests</h2>${p.map(r=>`<p>${r.name} (${fmt(r.left)} left)<br><button onclick="this.closest('.modal').remove();start('${r.id}')">Resume</button></p>`).join('')}<button class="alt" onclick="this.closest('.modal').remove()">Later</button></div>`;app.append(d)}
function learn(x){const list=x===undefined?SUB:[SUB[x]];app.innerHTML='<h1>Learn</h1>'+list.map(s=>`<h2>${s} roadmap</h2><ol class="road">${TOPICS.map((t,i)=>t.s!==s?'':`<li class="${S.count[`q.${i}.0`]||S.count[`t.${i}.0`]?'done':''}"><a href="#topic-${i}">${t.t}</a></li>`).join('')}</ol>`).join('')}
function topic(i){const t=TOPICS[i];if(!t)return learn();const br=t.n.map(l=>l.split(': '));
app.innerHTML=`<h1>${t.t}</h1><div class="box"><h2>Short notes</h2>${br.map(([k,x])=>`<p><b>${k}:</b> ${x}.</p>`).join('')}</div>
<div class="box"><h2>Mind map</h2><div class="map"><div class="root">${t.t}</div><ul>${br.map(([k,x])=>`<li><b>${k}</b><span>${x.split('; ').map(p=>`<small>${p}</small>`).join('')}</span></li>`).join('')}</ul></div></div>
<div class="box"><h2>Video lessons</h2>${VIDEOS[t.t]?`<iframe src="https://www.youtube.com/embed/${VIDEOS[t.t]}" allowfullscreen></iframe>`:br.map(([k])=>`<a class="btn alt" target="_blank" rel="noopener" href="${yt(t.t+' '+k+' RRB NTPC')}">Watch: ${k}</a>`).join('')}</div><h2>Practise this topic</h2><div class="grid">${series('q',i)}${series('t',i)}</div>`}
function tests(k='f'){const byTopic=k==='q'||k==='t';app.innerHTML=`<h1>Tests</h1>${Object.keys(K).map(x=>`<a class="btn ${x===k?'':'alt'}" href="#tests-${x}">${K[x][0]}</a>`).join('')}<p>1 mark per correct answer, one third deducted per wrong one. More sets appear as questions are added to the bank.</p>`+(byTopic?SUB.map(s=>`<h2>${s}</h2><div class="grid">${TOPICS.map((t,i)=>t.s===s?series(k,i):'').join('')}</div>`).join(''):`<div class="grid">${series(k)}</div>`)}
function start(id){clearInterval(tick);const [k,ti,n]=id.split('.'),size=K[k][1];
if(S.paused[id])run=S.paused[id];else{const Q=groups(k,ti).flatMap(g=>mix(g.slice(n*size,(+n+1)*size))).map(q=>({q:q.q,c:q.c,e:q.e,ti:q.ti,o:mix([q.c,...q.w]),a:null,r:false,seen:false,sec:0}));run={id,name:title(k,ti,n),Q,i:0,left:Q.length*K[k][2]}}
resume()}
function resume(){let t=Date.now();clearInterval(tick);tick=setInterval(()=>{const s=Math.floor((Date.now()-t)/1000);if(!s)return;t+=s*1000;run.left=Math.max(0,run.left-s);run.Q[run.i].sec+=s;persist();if(!run.left)return finish();const c=$('#clock');if(c)c.textContent=fmt(run.left)},300);draw()}
function persist(){S.paused[run.id]=run;save()}
function pause(){clearInterval(tick);persist();app.innerHTML=`<div class="box"><h2>Test paused</h2><p>${run.name}, ${fmt(run.left)} left. Your answers are saved on this device.</p><button onclick="resume()">Resume test</button><a class="btn alt" href="#home">Exit to dashboard</a></div>`}
function draw(){const {Q,i}=run,q=Q[i];q.seen=true;persist();
app.innerHTML=`<h2>${run.name}</h2><div class="cbt"><div class="box"><b>Question ${i+1} of ${Q.length}</b> <span class="mut">${TOPICS[q.ti].s}</span><p>${q.q}</p>${q.o.map((o,k)=>`<label class="opt"><input type="radio" name="o" ${q.a===o?'checked':''} onchange="pick(${k})"> ${o}</label>`).join('')}
<button class="alt" onclick="go(${i-1})">Previous</button><button class="alt" onclick="pick(-1)">Clear response</button><button class="alt" onclick="mark()">${q.r?'Unmark review':'Mark for review'}</button><button onclick="go(${(i+1)%Q.length})">Save and next</button></div>
<aside class="box">Time left<div class="big" id="clock">${fmt(run.left)}</div><button class="alt" onclick="pause()">Pause</button>${SUB.map(s=>{const h=Q.map((x,j)=>TOPICS[x.ti].s!==s?'':`<button class="${x.r?'rev':x.a?'ans':x.seen?'seen':''} ${j===i?'cur':''}" onclick="go(${j})">${j+1}</button>`).join('');return h&&`<h3>${s}</h3><div class="pal">${h}</div>`}).join('')}<p class="mut">Green answered, red not answered, violet marked, grey not visited.</p><button onclick="ask(this)">Submit test</button></aside></div>`}
function go(i){if(i<0||i>=run.Q.length)return;run.i=i;draw()}
function pick(k){const q=run.Q[run.i];q.a=k<0?null:q.o[k];draw()}
function mark(){const q=run.Q[run.i];q.r=!q.r;draw()}
function ask(b){if(b.dataset.ok)return finish();b.dataset.ok=1;b.textContent=`${run.Q.filter(q=>!q.a).length} unanswered. Tap again to submit`}
function finish(){clearInterval(tick);const {id,name,Q}=run,c=Q.filter(q=>q.a===q.c).length,w=Q.filter(q=>q.a&&q.a!==q.c).length,at=Date.now();
S.tries.push({at,id,name,c,w,max:Q.length,score:+(c-w/3).toFixed(2),acc:c+w?Math.round(c*100/(c+w)):0,Q});S.tries=S.tries.slice(-40);S.count[id]=(S.count[id]||0)+1;delete S.paused[id];S.days[day()]=1;run=null;save();location.hash='result-'+at}
const why=q=>q.e||TOPICS[q.ti].n.find(l=>l.toLowerCase().includes(q.c.toLowerCase()))||TOPICS[q.ti].n.join('. ');
function result(at){const r=S.tries.find(x=>x.at==at);if(!r)return progress();const by={};r.Q.forEach(q=>{const x=by[q.ti]||(by[q.ti]=[0,0]);x[0]+=q.a===q.c;x[1]++});const rows=Object.entries(by).map(([i,[c,n]])=>[TOPICS[i].t,Math.round(c*100/n)]),names=f=>rows.filter(f).map(x=>x[0]).join(', ')||'None yet',secs=r.Q.reduce((a,q)=>a+q.sec,0);
app.innerHTML=`<h1>${r.name}: report</h1><div class="box"><div class="big">${r.score} / ${r.max}</div><p>${r.c} correct, ${r.w} wrong, ${r.max-r.c-r.w} skipped. Accuracy ${r.acc}%. Time ${fmt(secs)}. Attempts: ${S.count[r.id]||1}.</p>${r.id.includes('.')?`<button onclick="start('${r.id}')">Reattempt</button>`:''}<button class="alt" onclick="print()">Print report</button></div>
<div class="grid"><div class="box"><h3 class="ok">Strong topics (75% or more)</h3>${names(x=>x[1]>=75)}</div><div class="box"><h3 class="no">Weak topics (below 50%)</h3>${names(x=>x[1]<50)}</div></div>
<div class="box"><h2>Subject performance</h2>${bars(bySubject(r.Q))}<h2>Topic performance</h2>${bars(rows)}</div><h2>Solutions</h2><p>Tap a question to see the explanation.</p>${['All','Wrong','Correct','Skipped'].map(f=>`<button class="alt" onclick="show('${f}')">${f}</button>`).join('')}
${r.Q.map((q,k)=>{const st=!q.a?'Skipped':q.a===q.c?'Correct':'Wrong';return `<details class="box" data-s="${st}"><summary><b class="${st==='Correct'?'ok':'no'}">${st}</b> ${k+1}. ${q.q}</summary><p>Your answer: ${q.a||'None'} (${q.sec} sec)</p><p class="ok">Correct answer: ${q.c}</p><p><b>Explanation:</b> ${why(q)}</p><a class="btn alt" target="_blank" rel="noopener" href="${yt(q.q+' explanation')}">Video solution</a><a class="btn alt" href="#topic-${q.ti}">Revise topic</a></details>`}).join('')}`}
function show(f){document.querySelectorAll('details').forEach(d=>d.hidden=f!=='All'&&d.dataset.s!==f)}
function progress(){app.innerHTML=`<h1>My progress</h1><div class="box">${graph()}</div><div class="box"><h2>Accuracy by subject</h2>${bars(bySubject(S.tries.flatMap(t=>t.Q)))}</div><h2>History</h2>${[...S.tries].reverse().map(a=>`<div class="box"><a href="#result-${a.at}">${a.name}</a>: ${a.score}/${a.max}, ${status(a.id)}</div>`).join('')}`}
function route(){clearInterval(tick);run=null;const [p,x]=location.hash.slice(1).split('-');({learn,tests,progress,topic,result,pyq}[p]||home)(x);scrollTo(0,0)}
route();
