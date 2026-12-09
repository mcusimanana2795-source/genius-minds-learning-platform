/* Genius Minds refreshed parent portal + onboarding views */
(function(){
 const KEY='gm_assessment_v2', $=id=>document.getElementById(id);
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const list=d=>Array.isArray(d.learners)?d.learners.map(x=>typeof x==='string'?{name:x}:x):[];
 function parent(){
  const d=read(), learners=list(d), attempts=d.attempts||[], attendance=d.attendance||[];
  $('pageTitle').textContent='Parent portal';
  const names=[...new Set([...learners.map(x=>x.name),...attempts.map(x=>x.learner)].filter(Boolean))];
  $('app').innerHTML='<div class="gm-xhead"><div><small>FAMILY LEARNING OVERVIEW</small><h1>Parent portal</h1><p class="muted">Follow learning activity, assessment performance and attendance in one place.</p></div></div>'+
  '<div class="grid"><div class="card"><div class="muted">Learners</div><div class="stat">'+names.length+'</div><p class="small muted">Profiles in this browser</p></div><div class="card"><div class="muted">Assessments completed</div><div class="stat">'+attempts.length+'</div><p class="small muted">Recorded attempts</p></div><div class="card"><div class="muted">Attendance records</div><div class="stat">'+attendance.length+'</div><p class="small muted">Tutoring sessions recorded</p></div></div>'+
  (names.length?names.map(n=>{const a=attempts.filter(x=>x.learner===n),avg=a.length?Math.round(a.reduce((s,x)=>s+(+x.percent||0),0)/a.length):0,at=attendance.filter(x=>x.learner===n);return '<section class="card" style="margin-top:16px"><div class="row"><div><span class="tag">LEARNER PROGRESS</span><h2 style="margin:9px 0 2px">'+esc(n)+'</h2><p class="small muted">Grade '+esc((learners.find(x=>x.name===n)||{}).grade||'—')+'</p></div><div style="text-align:right"><div class="stat">'+avg+'%</div><small class="muted">Assessment average</small></div></div><div class="grid" style="margin-top:15px"><div><b>'+a.length+'</b><p class="small muted">Assessments</p></div><div><b>'+a.filter(x=>x.percent>=70).length+'</b><p class="small muted">Concepts at 70%+</p></div><div><b>'+at.filter(x=>x.status==='Present'||x.status==='Late').length+'</b><p class="small muted">Present / late sessions</p></div></div>'+(a.length?'<div class="table-wrap" style="margin-top:12px"><table><thead><tr><th>Subject</th><th>Concept</th><th>Mark</th><th>Result</th></tr></thead><tbody>'+a.slice().reverse().slice(0,8).map(x=>'<tr><td>'+esc(x.subject)+'</td><td>'+esc(x.concept)+'</td><td>'+esc(x.score)+'/'+esc(x.max)+'</td><td>'+esc(x.percent)+'%</td></tr>').join('')+'</tbody></table></div>':'<p class="muted small">No assessment results have been recorded yet.</p>')+'</section>'}).join(''):'<div class="card" style="margin-top:16px"><h2>Start with a learner profile</h2><p class="muted">Add a learner to begin tracking progress.</p><button class="btn gold" onclick="view(\'learners\')">Add learner</button></div>')+
  '<p class="notice small">This portal displays information saved in this browser only. It is a demonstration and does not provide secure parent accounts or cross-device synchronisation.</p>';
 }
 function register(){
  $('pageTitle').textContent='Learner registration';
  $('app').innerHTML='<div class="gm-xhead"><div><small>GET STARTED WITH GENIUS MINDS</small><h1>Register a learner</h1><p class="muted">Create a local learner profile to begin lessons and keep assessment results together.</p></div></div><div class="card" style="max-width:720px"><div class="gm-studio-form"><div><label for="gmRegName">Learner full name</label><input id="gmRegName" placeholder="Enter learner name"></div><div><label for="gmRegGrade">Grade</label><select id="gmRegGrade">'+Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'">Grade '+(i+1)+'</option>').join('')+'</select></div><div><label for="gmRegGuardian">Parent / guardian</label><input id="gmRegGuardian" placeholder="Optional"></div><div><label for="gmRegContact">Contact detail</label><input id="gmRegContact" placeholder="Optional"></div></div><button class="btn gold" id="gmRegSave" style="margin-top:18px">Create learner profile</button><p class="small muted">No password or secure account is created in this demonstration.</p></div>';
  $('gmRegSave').onclick=()=>{const n=$('gmRegName').value.trim();if(!n)return alert('Enter the learner name.');let d=read();d.learners=Array.isArray(d.learners)?d.learners:[];if(d.learners.some(x=>(typeof x==='string'?x:x.name).toLowerCase()===n.toLowerCase()))return alert('This learner already exists.');d.learners.push({name:n,grade:+$('gmRegGrade').value,guardian:$('gmRegGuardian').value.trim(),contact:$('gmRegContact').value.trim()});localStorage.setItem(KEY,JSON.stringify(d));$('learner').value=n;alert('Learner profile created on this device.');window.view('home')};
 }

 function billing(){
  const d=read(),attendance=Array.isArray(d.attendance)?d.attendance:[],learners=list(d);
  $('pageTitle').textContent='Attendance statements';
  const month=new Date().toISOString().slice(0,7);
  $('app').innerHTML='<div class="gm-xhead"><div><small>TUTORING ADMINISTRATION</small><h1>Attendance statements</h1><p class="muted">Calculate monthly tutoring charges from the attendance register.</p></div><button class="btn light" onclick="window.print()">Print / Save as PDF</button></div><div class="notice">Daily fee: R80 per learner per calendar day marked Present or Late. Late attendance is charged at the full daily rate. Multiple sessions on the same day count once.</div><div class="card"><label for="gmStatementMonth">Statement month</label><input type="month" id="gmStatementMonth" value="'+month+'"></div><div id="gmStatementOutput"></div>';
  function draw(){
   const m=$('gmStatementMonth').value,valid=attendance.filter(a=>(a.date||'').slice(0,7)===m&&['present','late'].includes(String(a.status||'').toLowerCase()));
   const names=[...new Set([...learners.map(x=>x.name),...valid.map(x=>x.learner)].filter(Boolean))];
   const days={};valid.forEach(a=>{const n=a.learner||'Unassigned';days[n]=days[n]||new Set();days[n].add(a.date)});
   const rows=names.map(n=>({name:n,days:days[n]?.size||0,total:(days[n]?.size||0)*80}));
   const grand=rows.reduce((v,x)=>v+x.total,0),count=rows.reduce((v,x)=>v+x.days,0);
   $('gmStatementOutput').innerHTML='<div class="grid" style="margin-top:15px"><div class="card"><div class="muted">Learners billed</div><div class="stat">'+rows.filter(x=>x.days).length+'</div></div><div class="card"><div class="muted">Chargeable learner-days</div><div class="stat">'+count+'</div></div><div class="card"><div class="muted">Total due</div><div class="stat">R'+grand.toFixed(2)+'</div></div></div><div class="card" style="margin-top:15px"><h2>Monthly statements · '+esc(m)+'</h2><div class="table-wrap"><table><thead><tr><th>Learner</th><th>Chargeable days</th><th>Daily rate</th><th>Total due</th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+x.days+'</td><td>R80.00</td><td><b>R'+x.total.toFixed(2)+'</b></td></tr>').join('')+'</tbody><tfoot><tr><th colspan="3">Total</th><th>R'+grand.toFixed(2)+'</th></tr></tfoot></table></div></div><div class="card" style="margin-top:15px"><h2>Attendance detail</h2><div class="table-wrap"><table><thead><tr><th>Date</th><th>Learner</th><th>Status</th><th>Session</th></tr></thead><tbody>'+valid.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||'')).map(a=>'<tr><td>'+esc(a.date)+'</td><td>'+esc(a.learner)+'</td><td>'+esc(a.status)+'</td><td>'+esc(a.session||'—')+'</td></tr>').join('')+'</tbody></table></div></div>';
  }
  $('gmStatementMonth').onchange=draw;draw();
 }

 const nav=document.querySelector('.nav');
 if(nav){
  [['parent','Parent portal'],['register','Register learner'],['billing','Attendance statements']].forEach(([id,label])=>{if(!nav.querySelector('[data-view="'+id+'"]')){const b=document.createElement('button');b.dataset.view=id;b.textContent=label;b.onclick=()=>window.view(id);nav.appendChild(b)}});
 }
 const previous=window.view;
 window.view=function(v){if(v==='parent'){document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view==='parent'));parent();return}if(v==='register'){document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view==='register'));register();return}if(v==='billing'){document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view==='billing'));billing();return}previous(v)};
 const role=$('role');if(role){const o=document.createElement('option');o.value='parent';o.textContent='Parent view';role.appendChild(o);role.onchange=e=>window.view(e.target.value==='teacher'?'teacher':e.target.value==='parent'?'parent':'home')}
})();
