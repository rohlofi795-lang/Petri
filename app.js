const $=s=>document.querySelector(s),app=$('#app'),KEY='patri1',SUB=['History','Geography','Polity','Economy','Biology','Static GK'];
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
const groups=(k,ti)=>k==='q'||k==='t'?[qs(ti)]:SUB.map(pool);
const sets=(k,ti=0)=>Math.min(K[k][3],Math.max(...groups(k,ti).map(g=>Math.ceil(g.length/K[k][1]))));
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
<div class="grid">${SUB.map((s,i)=>`<a class="tile c${i}" href="#learn-${i}"><h2>${s}</h2>${TOPICS.filter(t=>t.s===s).length} topics, ${pool(s).length} questions</a>`).join('')}</div><h2>RRB JE PYQ</h2><div class="box"><p>Upload previous-year RRB JE CBT-2 question-paper PDFs and turn them into practice exams.</p><a class="btn gold" href="#rrbje">Open RRB JE PYQ</a></div>
<h2>Practise</h2>
<div class="grid">${[['q','Short quizzes by topic'],['t','Longer tests by topic'],['x','A little of every subject'],['f','All subjects, in sections'],['m','The longest challenge']].map(([k,d])=>`<a class="tile" href="#tests-${k}"><h3>${K[k][0]}</h3>${d}</a>`).join('')}</div>
<div class="grid"><div class="box"><h3>Exam countdown</h3><div class="big">${left===null?'Set date':left<0?'Date passed':left+' days'}</div><input type="date" id="ex" value="${S.exam}" aria-label="Exam date"></div><div class="box"><h3>${n.toLocaleString('en',{month:'long'})} study calendar</h3><div class="cal">${c}</div></div><div class="box"><h3>Learning graph</h3>${graph()}</div></div>`;
$('#ex').onchange=e=>{S.exam=e.target.value;save();home()};popup()}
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

// RRB JE PYQ: locally uploaded PDF papers are parsed in the browser.
let jeExams=[], jeRun=null, jeTick=null;
function jeHome(){
 app.innerHTML=`<h1>RRB JE PYQ</h1>
 <div class="box"><h2>Upload previous-year question paper</h2>
 <p>Select a text-based PDF. The exam title will be taken from its filename. Your PDF is processed in this browser and is not uploaded to a server.</p>
 <input id="jePdf" type="file" accept="application/pdf,.pdf">
 <p class="mut">Best results: selectable-text PDFs containing numbered questions and four options (A–D). Scanned/image-only PDFs need OCR and may not be readable.</p>
 <button id="jeImport">Import PDF and create test</button><p id="jeMsg" role="status"></p></div>
 <h2>Your RRB JE papers</h2><div id="jeList" class="grid">${jeExams.length?jeExams.map((e,i)=>`<div class="box"><h3>${escJE(e.title)}</h3><p>${e.questions.length} questions detected</p><button onclick="jeStart(${i})">Start CBT-2 test</button><button class="alt" onclick="jeDelete(${i})">Delete</button></div>`).join(''):'<p class="mut">No papers imported yet. Upload a PDF above.</p>'}</div>
 <a class="btn alt" href="#home">Back to home</a>`;
 $('#jeImport').onclick=jeImport;
}
function escJE(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function jeParse(text){
 // Normalize common PDF line breaks while preserving question/option markers.
 let t=text.replace(/\u00a0/g,' ').replace(/[ \t]+/g,' ').replace(/\r/g,'\n');
 // Join soft line wraps; retain lines that appear to start a question or option.
 let lines=t.split('\n').map(x=>x.trim()).filter(Boolean);
 let blocks=[], cur='';
 const qStart=/^(?:Q(?:uestion)?\.?\s*)?\d{1,3}\s*[.)\-:]\s+/i;
 for(const line of lines){
   if(qStart.test(line)){if(cur)blocks.push(cur);cur=line;}
   else if(cur)cur+=' '+line;
 }
 if(cur)blocks.push(cur);
 const out=[];
 for(let b of blocks){
   b=b.replace(/^(?:Q(?:uestion)?\.?\s*)?\d{1,3}\s*[.)\-:]\s*/i,'');
   const matches=[...b.matchAll(/(?:^|\s)(?:\(([A-D])\)|([A-D])[.)])\s*/g)];
   if(matches.length<4)continue;
   const stem=b.slice(0,matches[0].index).trim();
   const opts=[];
   for(let j=0;j<matches.length;j++){
     const start=matches[j].index+matches[j][0].length;
     const end=j+1<matches.length?matches[j+1].index:b.length;
     const val=b.slice(start,end).trim();
     if(val)opts.push(val);
   }
   if(stem.length>8&&opts.length>=4)out.push({q:stem,o:opts.slice(0,4)});
 }
 // Deduplicate repeated page-header extraction.
 const seen=new Set();
 return out.filter(q=>{const k=q.q.toLowerCase().replace(/\W/g,'');if(seen.has(k))return false;seen.add(k);return true});
}
async function jeImport(){
 const file=$('#jePdf').files[0],msg=$('#jeMsg');
 if(!file){msg.textContent='Please choose a PDF first.';return;}
 if(!window.pdfjsLib){msg.textContent='PDF reader is still loading. Please try again in a moment.';return;}
 msg.textContent='Reading PDF and detecting questions…';
 try{
  const data=await file.arrayBuffer();
  const pdf=await pdfjsLib.getDocument({data}).promise;
  let all='';
  for(let p=1;p<=pdf.numPages;p++){
   const page=await pdf.getPage(p),tc=await page.getTextContent();
   const items=tc.items;
   // Group text items by visual line, left-to-right, for more reliable extraction.
   const groups={};
   for(const it of items){const y=Math.round(it.transform[5]/3)*3;(groups[y]||(groups[y]=[])).push(it);}
   const ys=Object.keys(groups).map(Number).sort((a,b)=>b-a);
   all+=ys.map(y=>groups[y].sort((a,b)=>a.transform[4]-b.transform[4]).map(x=>x.str).join(' ')).join('\n')+'\n';
  }
  const questions=jeParse(all);
  if(!questions.length){msg.textContent='No MCQ questions could be detected. This may be a scanned PDF or use a different question/option layout. Try a selectable-text PDF.';return;}
  const title=file.name.replace(/\.pdf$/i,'').replace(/[_-]+/g,' ').trim();
  jeExams.push({title,questions,source:file.name});
  try{localStorage.setItem('patri_rrbje',JSON.stringify(jeExams));}catch(e){msg.textContent='Questions detected, but this paper is too large to save in browser storage. Keep this tab open and try a smaller PDF.';jeExams.pop();return;}
  msg.textContent=`Successfully imported ${questions.length} questions.`;
  jeHome();
 }catch(err){msg.textContent='Could not read this PDF. Please try another PDF file.';}
}
function jeDelete(i){jeExams.splice(i,1);localStorage.setItem('patri_rrbje',JSON.stringify(jeExams));jeHome()}
function jeStart(i){
 const e=jeExams[i];if(!e)return;
 clearInterval(jeTick);
 jeRun={title:e.title,Q:e.questions.map(x=>({q:x.q,o:x.o,a:null,review:false,seen:false})),i:0,left:e.questions.length*60};
 jeDraw();let last=Date.now();
 jeTick=setInterval(()=>{const now=Date.now(),d=Math.floor((now-last)/1000);if(d){last+=d*1000;jeRun.left=Math.max(0,jeRun.left-d);const c=$('#jeClock');if(c)c.textContent=fmt(jeRun.left);if(!jeRun.left)jeFinish()}},500);
}
function jeDraw(){
 const r=jeRun,q=r.Q[r.i];q.seen=true;
 app.innerHTML=`<h2>${escJE(r.title)} — CBT-2 Practice</h2><div class="cbt"><div class="box"><b>Question ${r.i+1} of ${r.Q.length}</b><p>${escJE(q.q)}</p>${q.o.map((o,k)=>`<label class="opt"><input type="radio" name="jeopt" ${q.a===k?'checked':''} onchange="jePick(${k})"> ${String.fromCharCode(65+k)}. ${escJE(o)}</label>`).join('')}
 <button class="alt" onclick="jeGo(${r.i-1})">Previous</button><button class="alt" onclick="jePick(-1)">Clear response</button><button class="alt" onclick="jeMark()">${q.review?'Unmark review':'Mark for review'}</button><button onclick="jeGo(${r.i+1})">Save and next</button></div>
 <aside class="box"><b>Time left</b><div class="big" id="jeClock">${fmt(r.left)}</div><p class="mut">Question palette</p><div class="pal">${r.Q.map((x,j)=>`<button class="${x.review?'rev':x.a!==null?'ans':x.seen?'seen':''} ${j===r.i?'cur':''}" onclick="jeGo(${j})">${j+1}</button>`).join('')}</div><p class="mut">Green: answered · Red: visited · Violet: review</p><button onclick="jeFinish()">Submit test</button></aside></div>`;
}
function jePick(k){jeRun.Q[jeRun.i].a=k<0?null:k;jeDraw()}
function jeGo(i){if(i<0||i>=jeRun.Q.length)return;jeRun.i=i;jeDraw()}
function jeMark(){jeRun.Q[jeRun.i].review=!jeRun.Q[jeRun.i].review;jeDraw()}
function jeFinish(){
 if(!jeRun)return;clearInterval(jeTick);
 const r=jeRun,answered=r.Q.filter(q=>q.a!==null).length,review=r.Q.filter(q=>q.review).length;
 app.innerHTML=`<h1>${escJE(r.title)} — Test submitted</h1><div class="box"><div class="big">${answered} / ${r.Q.length}</div><p>Questions attempted: ${answered}</p><p>Unanswered: ${r.Q.length-answered}</p><p>Marked for review: ${review}</p><p class="mut">This PDF did not provide a verified answer key, so marks and accuracy cannot be calculated reliably. Your responses are shown below for review.</p><button onclick="jeStart(${jeExams.findIndex(e=>e.title===r.title)})">Reattempt</button><a class="btn alt" href="#rrbje">Back to RRB JE PYQ</a></div><h2>Response review</h2>${r.Q.map((q,i)=>`<details class="box"><summary>Q${i+1}. ${escJE(q.q)}</summary><p>Your response: ${q.a===null?'Not answered':String.fromCharCode(65+q.a)+'. '+escJE(q.o[q.a])}</p></details>`).join('')}`;
 jeRun=null;
}
try{jeExams=JSON.parse(localStorage.getItem('patri_rrbje')||'[]')}catch(e){jeExams=[]}

function route(){clearInterval(tick);run=null;const [p,x]=location.hash.slice(1).split('-');if(p==='rrbje')jeHome();else ({learn,tests,progress,topic,result}[p]||home)(x);scrollTo(0,0)}
addEventListener('hashchange',route);route();
